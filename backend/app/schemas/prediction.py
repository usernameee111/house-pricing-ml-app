from pydantic import BaseModel

class PredictionRequest(BaseModel):
    location_grouped: str
    carpet_area_sqft: float
    floor_num: int
    bathroom: int
    balcony: int
    Furnishing: str      # تأكدي من الحرف الكبير لو الموديل طالبه كدة
    Transaction: str
    Ownership: str
    facing: str
    car_parking: int     # أضيفي الأعمدة الناقصة اللي ظهرت في الخطأ
    society_grouped: str