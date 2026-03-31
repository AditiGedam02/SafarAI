import json
import os
from typing import Any

import firebase_admin
from firebase_admin import credentials, firestore


_firestore_client = None


def _init_firebase() -> firestore.Client | None:
    cred_json = os.getenv("FIREBASE_CREDENTIALS_JSON", "").strip()
    cred_file = os.getenv("FIREBASE_CREDENTIALS_FILE", "").strip()

    if not cred_json and not cred_file:
        return None

    if not firebase_admin._apps:
        if cred_json:
            cred_info = json.loads(cred_json)
            cred = credentials.Certificate(cred_info)
        else:
            cred = credentials.Certificate(cred_file)
        firebase_admin.initialize_app(cred)

    return firestore.client()


def get_firestore_client() -> firestore.Client | None:
    global _firestore_client
    if _firestore_client is None:
        _firestore_client = _init_firebase()
    return _firestore_client


def save_trip(trip: dict[str, Any]) -> str | None:
    client = get_firestore_client()
    if client is None:
        return None
    doc_ref = client.collection("trips").document()
    doc_ref.set(trip)
    return doc_ref.id


def list_trips(limit: int = 25) -> list[dict[str, Any]]:
    client = get_firestore_client()
    if client is None:
        return []
    docs = (
        client.collection("trips")
        .order_by("created_at", direction=firestore.Query.DESCENDING)
        .limit(limit)
        .stream()
    )
    results = []
    for doc in docs:
        payload = doc.to_dict()
        payload["id"] = doc.id
        results.append(payload)
    return results
