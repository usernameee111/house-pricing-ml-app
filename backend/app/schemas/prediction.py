from pydantic import BaseModel

class PredictionRequest(BaseModel):
    location_grouped: str
    carpet_area_sqft: float
    floor_num: int
    bathroom: int
    balcony: int
    Furnishing: str
    Transaction: str
    Ownership: str
    facing: str
    car_parking: int
    society_grouped: str


class PredictionResponse(BaseModel):
    predicted_price: float