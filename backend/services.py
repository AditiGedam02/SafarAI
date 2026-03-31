import os
import json
import hashlib
from datetime import datetime, timedelta

from langchain_openai import ChatOpenAI
from langchain_core.prompts import PromptTemplate
from passlib.context import CryptContext
from jose import jwt
from dotenv import load_dotenv

load_dotenv()

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "").strip()
DEMO_MODE_KEYS = {
    "",
    "demo",
    "default",
    "changeme",
    "your_openai_api_key",
    "your-openai-key",
}
DEMO_MODE = OPENAI_API_KEY.lower() in DEMO_MODE_KEYS


def _demo_itinerary(destination: str, days: int, budget: str) -> str:
    sample = {
        "hotels": [
            {
                "name": f"Harbor Light Hotel, {destination}",
                "address": "Central waterfront district",
                "price": "$140/night",
                "rating": "4.6",
                "description": "Walkable to top sights with panoramic skyline views.",
            },
            {
                "name": "Old Town Courtyard",
                "address": "Historic quarter",
                "price": "$110/night",
                "rating": "4.4",
                "description": "Boutique stay with local breakfast and quiet courtyard.",
            },
        ],
        "itinerary": [
            {
                "day": "Day 1",
                "plan": "Arrival, city highlights, and sunset promenade",
                "activities": [
                    {
                        "time": "10:00 AM",
                        "placeName": "Old Town Walking Tour",
                        "placeDetails": "Guided walk through historic streets and markets.",
                        "ticketPricing": "$15",
                        "travelTime": "15 mins",
                    },
                    {
                        "time": "03:00 PM",
                        "placeName": "Museum of Culture",
                        "placeDetails": "Curated exhibits with audio guide in English.",
                        "ticketPricing": "$12",
                        "travelTime": "10 mins",
                    },
                ],
            },
            {
                "day": "Day 2",
                "plan": "Nature escape and food crawl",
                "activities": [
                    {
                        "time": "09:00 AM",
                        "placeName": "Coastal Park Trail",
                        "placeDetails": "Easy scenic hike with panoramic lookout.",
                        "ticketPricing": "Free",
                        "travelTime": "25 mins",
                    },
                    {
                        "time": "06:00 PM",
                        "placeName": "Local Street Food Lane",
                        "placeDetails": "Taste regional specialties and night market snacks.",
                        "ticketPricing": "$10-$20",
                        "travelTime": "12 mins",
                    },
                ],
            },
        ],
        "tips": [
            "Start early to avoid crowds.",
            "Keep cash for local markets.",
        ],
    }
    sample["itinerary"] = sample["itinerary"][: max(1, min(days, 5))]
    return json.dumps(sample)


# --- SECURITY & AUTH ---
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
SECRET_KEY = os.getenv("SECRET_KEY", "supersecretkey_change_in_prod")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24


def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)


def get_password_hash(password):
    return pwd_context.hash(password)


def create_access_token(data: dict, expires_delta: timedelta | None = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)


# --- BLOCKCHAIN SIMULATION ---
def create_tourist_id(user_data: str) -> str:
    """Simulates creating a blockchain representation of a tourist ID using SHA256 hashing."""
    hash_obj = hashlib.sha256(user_data.encode())
    return f"did:safarai:{hash_obj.hexdigest()}"


def verify_tourist_id(did: str, user_data: str) -> bool:
    """Verifies that the provided data matches the hashed DID."""
    hash_obj = hashlib.sha256(user_data.encode())
    expected_did = f"did:safarai:{hash_obj.hexdigest()}"
    return expected_did == did


def search_places(query: str, limit: int = 8) -> list[dict]:
    if DEMO_MODE:
        return []
    llm = ChatOpenAI(model="gpt-4o-mini", temperature=0.4)
    prompt = (
        f"List {limit} popular tourist places in {query}. "
        "Return JSON array of objects with fields name and shortDescription."
    )
    raw = str(llm.invoke(prompt).content)
    cleaned = raw.replace("```json", "").replace("```", "").strip()
    try:
        parsed = json.loads(cleaned)
    except json.JSONDecodeError:
        return []
    if isinstance(parsed, list):
        return parsed
    return []


# --- AI SERVICES ---
def generate_itinerary(
    destination: str, days: int, budget: str, preferences: str | None = None
) -> tuple[str, str]:
    """Generates a travel itinerary using OpenAI only."""
    if DEMO_MODE:
        return _demo_itinerary(destination, days, budget), "demo"

    try:
        pref_value = preferences or "General"
        llm = ChatOpenAI(
            model="gpt-4o-mini",
            temperature=0.7,
            model_kwargs={"response_format": {"type": "json_object"}},
        )
        prompt_template = PromptTemplate.from_template(
            "Generate a detailed day-wise travel itinerary for {destination} for {days} days under {budget}. "
            "Travel style: {preferences}. Include places to visit, hotels, activities, and travel tips.\n"
            "You MUST respond ONLY with a valid JSON object. Do not include markdown formatting like ```json. "
            "The JSON must exactly match this structure:\n"
            "{{\n"
            '  "hotels": [\n'
            '    {{ "name": "Name", "address": "Address", "price": "$100/night", "rating": "4.5", "description": "brief text" }}\n'
            "  ],\n"
            '  "itinerary": [\n'
            "    {{\n"
            '      "day": "Day 1",\n'
            '      "plan": "Theme for the day",\n'
            '      "activities": [\n'
            '        {{ "time": "09:00 AM", "placeName": "Name", "placeDetails": "Details", "ticketPricing": "$10", "travelTime": "10 mins" }}\n'
            "      ]\n"
            "    }}\n"
            "  ],\n"
            '  "tips": ["Tip 1", "Tip 2"]\n'
            "}}\n"
        )
        prompt = prompt_template.format(
            destination=destination,
            days=days,
            budget=budget,
            preferences=pref_value,
        )
        raw = str(llm.invoke(prompt).content)
    except Exception:
        return _demo_itinerary(destination, days, budget), "demo"

    cleaned = raw.replace("```json", "").replace("```", "").strip()
    try:
        parsed = json.loads(cleaned)
    except json.JSONDecodeError:
        left = cleaned.find("{")
        right = cleaned.rfind("}")
        if left != -1 and right != -1 and right > left:
            try:
                parsed = json.loads(cleaned[left : right + 1])
            except json.JSONDecodeError:
                return _demo_itinerary(destination, days, budget), "demo"
        else:
            return _demo_itinerary(destination, days, budget), "demo"

    if not isinstance(parsed, dict) or "itinerary" not in parsed:
        return _demo_itinerary(destination, days, budget), "demo"
    return json.dumps(parsed), "openai"


def analyze_safety(location: str) -> dict:
    """Uses LLM to simulate a safety score based on known data for MVP."""
    if DEMO_MODE:
        return {
            "score": "High",
            "summary": f"{location} is trending safe for travelers. Stay mindful at night markets and busy transit hubs for pickpocketing.",
        }
    llm = ChatOpenAI(model="gpt-4o-mini", temperature=0.2)
    prompt_template = PromptTemplate.from_template(
        "Analyze the safety level of {location} for tourists based on general crime, weather, "
        "and tourist reviews. Provide a summary and a discrete safety score (Low, Medium, or High). "
        "Return the response precisely in this format:\nScore: <Score>\nSummary: <Summary>"
    )
    prompt = prompt_template.format(location=location)
    response = str(llm.invoke(prompt).content)

    score = "Medium"
    summary = response
    if "Score:" in response:
        parts = response.split("Score:")
        if len(parts) > 1:
            sub = parts[1].split("\n")[0].strip()
            score = sub
    return {"score": score, "summary": summary[:200] + "..."}


def chat_with_bot(message: str, history: list) -> str:
    """Multilingual chatbot functionality."""
    if DEMO_MODE:
        return (
            "Demo mode is active. Ask me about top sights, local food, or budget tips!"
        )
    llm = ChatOpenAI(model="gpt-4o-mini", temperature=0.7)
    history_str = "\n".join([f"User: {h['user']}\nBot: {h['bot']}" for h in history])
    prompt = (
        "You are a helpful travel assistant for SafarAI. "
        "Help the user in English or Hindi (auto-translate depending on user's language). "
        f"Previous chat:\n{history_str}\n\nUser: {message}\nBot:"
    )
    return str(llm.invoke(prompt).content)


def ai_status() -> dict:
    key_set = bool(OPENAI_API_KEY and OPENAI_API_KEY.lower() not in DEMO_MODE_KEYS)
    return {
        "demo_mode": DEMO_MODE,
        "openai_key_set": key_set,
    }
