import pandas as pd

def preprocess_data(data: PredictionRequest):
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