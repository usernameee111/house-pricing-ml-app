from fastapi import APIRouter, Request, HTTPException
from app.schemas.prediction import PredictionRequest, PredictionResponse
from app.services.preprocessing import prepare_input_dataframe

router = APIRouter()

@router.get("/health")
def health_check():
    return {"status": "ok"}

@router.post("/predict", response_model=PredictionResponse)
def predict(request: PredictionRequest, req: Request):
    try:
        model = req.app.state.model
        df = prepare_input_dataframe(request)
        price = model.predict(df)
        return PredictionResponse(predicted_price=price)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))