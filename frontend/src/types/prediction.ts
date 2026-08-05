export interface PredictionRequest {
  location_grouped: string;
  carpet_area_sqft: number;
  floor_num: number;
  bathroom: number;
  balcony: number;
  Furnishing: string;
  Transaction: string;
  Ownership: string;
  facing: string;
  car_parking: number;
  society_grouped: string;
}

export interface PredictionResponse {
  predicted_price: number;
}
