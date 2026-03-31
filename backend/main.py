from fastapi import (
    FastAPI,
    Depends,
    HTTPException,
    status,
    WebSocket,
    WebSocketDisconnect,
)
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List, Optional
from datetime import timedelta, datetime
import asyncio
import json

from database import engine, Base, get_db
import models
import services
import firebase_client

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="SafarAI API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


# --- SCHEMAS ---
class UserCreate(BaseModel):
    username: str
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str


class ItineraryRequest(BaseModel):
    destination: str
    days: int
    budget: str
    preferences: Optional[str] = None


class ItineraryResponse(BaseModel):
    destination: str
    days: int
    budget: str
    itinerary_md: str
    trip_id: int
    source: str


class ChatRequest(BaseModel):
    message: str
    history: List[dict]  # {user: str, bot: str}


class CreateIDRequest(BaseModel):
    user_data: str  # Information to hash (e.g. passport number + name)


class VerifyIDRequest(BaseModel):
    did: str
    user_data: str


# --- WEBSOCKET MANAGER ---
class ConnectionManager:
    def __init__(self):
        self.active_connections: list[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def broadcast(self, message: str):
        for connection in self.active_connections:
            await connection.send_text(message)


manager = ConnectionManager()


# --- ROUTES ---
@app.get("/")
def read_root():
    return {"message": "SafarAI Backend is running. Visit /docs for API documentation."}


@app.post("/auth/register", response_model=Token)
def register(user: UserCreate, db: Session = Depends(get_db)):
    db_user = (
        db.query(models.User).filter(models.User.username == user.username).first()
    )
    if db_user:
        raise HTTPException(status_code=400, detail="Username already registered")

    hashed_pass = services.get_password_hash(user.password)
    new_user = models.User(username=user.username, hashed_password=hashed_pass)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    access_token = services.create_access_token(data={"sub": new_user.username})
    return {"access_token": access_token, "token_type": "bearer"}


@app.post("/auth/login", response_model=Token)
def login(user: UserCreate, db: Session = Depends(get_db)):
    db_user = (
        db.query(models.User).filter(models.User.username == user.username).first()
    )
    if not db_user or not services.verify_password(
        user.password, db_user.hashed_password
    ):
        raise HTTPException(status_code=400, detail="Incorrect username or password")

    access_token = services.create_access_token(data={"sub": db_user.username})
    return {"access_token": access_token, "token_type": "bearer"}


@app.post("/api/generate-itinerary", response_model=ItineraryResponse)
def generate_itinerary(req: ItineraryRequest, db: Session = Depends(get_db)):
    try:
        itinerary, source = services.generate_itinerary(
            req.destination, req.days, req.budget, req.preferences
        )
        itinerary = str(itinerary)
        source = str(source)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))

    trip_id = 0
    firebase_id = None
    try:
        # Save dummy trip without user for MVP simplicity (or require auth)
        trip = models.Trip(
            user_id=None,
            destination=req.destination,
            budget=req.budget,
            duration=req.days,
            itinerary_data=itinerary,
        )
        db.add(trip)
        db.commit()
        db.refresh(trip)
        trip_id = int(trip.id) if isinstance(trip.id, int) else 0
    except Exception:
        db.rollback()

    try:
        firebase_id = firebase_client.save_trip(
            {
                "destination": req.destination,
                "budget": req.budget,
                "duration": req.days,
                "preferences": req.preferences,
                "itinerary_data": itinerary,
                "source": source,
                "created_at": datetime.utcnow().isoformat(),
            }
        )
    except Exception:
        firebase_id = None

    return ItineraryResponse(
        destination=req.destination,
        days=req.days,
        budget=req.budget,
        itinerary_md=itinerary,
        trip_id=trip_id,
        source=source,
    )


@app.get("/api/get-safety-data")
def get_safety_data(location: str):
    data = services.analyze_safety(location)
    return {
        "location": location,
        "score": data["score"],
        "summary": data["summary"],
        "crime_rate": "Moderate",
        "weather_alert": "None",
    }


@app.get("/api/places")
def get_places(query: str, limit: int = 8):
    try:
        results = services.search_places(query, limit)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))
    return {"places": results}


@app.post("/api/create-tourist-id")
def create_tourist_id(req: CreateIDRequest, db: Session = Depends(get_db)):
    # Hash data to get DID
    did = services.create_tourist_id(req.user_data)
    # Could bind DID to a user
    return {"did": did, "qr_code_data": f"verify_url?did={did}&data={req.user_data}"}


@app.post("/api/verify-id")
def verify_id(req: VerifyIDRequest):
    is_valid = services.verify_tourist_id(req.did, req.user_data)
    return {"valid": is_valid, "did": req.did}


@app.post("/api/chatbot")
def chat(req: ChatRequest):
    reply = services.chat_with_bot(req.message, req.history)
    return {"reply": reply}


@app.get("/api/ai-status")
def ai_status():
    return services.ai_status()


@app.get("/api/trips")
def get_trips(db: Session = Depends(get_db)):
    firebase_trips = firebase_client.list_trips()
    if firebase_trips:
        return firebase_trips
    trips = db.query(models.Trip).all()
    return trips


# --- WEBSOCKETS ---
@app.websocket("/ws/alerts")
async def websocket_alerts(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            # Wait for any incoming messages or just ping
            data = await websocket.receive_text()
            # We don't really expect much from the client here, maybe "ping"
    except WebSocketDisconnect:
        manager.disconnect(websocket)


# A mock endpoint for an authority to trigger an alert
class AlertMsg(BaseModel):
    message: str
    severity: str


@app.post("/api/admin/send-alert")
async def send_admin_alert(alert: AlertMsg):
    await manager.broadcast(
        json.dumps({"message": alert.message, "severity": alert.severity})
    )
    return {"status": "Alert broadcasted"}
