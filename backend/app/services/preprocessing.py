import pandas as pd
from app.schemas.prediction import PredictionRequest


def prepare_input_dataframe(data: PredictionRequest) -> pd.DataFrame:
    df = pd.DataFrame([{
        'location_grouped': data.location_grouped,
        'carpet_area_sqft': data.carpet_area_sqft,
        'floor_num': data.floor_num,
        'bathroom': data.bathroom,
        'balcony': data.balcony,
        'Furnishing': data.Furnishing,
        'Transaction': data.Transaction,
        'Ownership': data.Ownership,
        'facing': data.facing,
        'car_parking': data.car_parking,
        'society_grouped': data.society_grouped
    }])
    return df