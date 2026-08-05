import json
from pathlib import Path

from fastapi import APIRouter, Request, HTTPException
from app.schemas.prediction import PredictionRequest, PredictionResponse
from app.services.preprocessing import prepare_input_dataframe

router = APIRouter()

LOCATIONS_FILE = Path(__file__).resolve().parents[2] / "data" / "locations.json"


@router.get("/health")
def health_check():
    return {"status": "ok"}


@router.get("/locations")
def get_locations():
    try:
        with open(LOCATIONS_FILE, "r", encoding="utf-8") as f:
            locations = json.load(f)
        return {"locations": locations}
    except FileNotFoundError:
        raise HTTPException(status_code=500, detail="locations.json not found on server")


@router.post("/predict", response_model=PredictionResponse)
def predict(request: PredictionRequest, req: Request):
    try:
        model = req.app.state.model
        df = prepare_input_dataframe(request)
        price = model.predict(df)
        return PredictionResponse(predicted_price=price)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))