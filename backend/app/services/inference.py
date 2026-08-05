import joblib
import numpy as np
import pandas as pd

class ModelInference:
    def __init__(self, model_path: str):
        self.model = joblib.load(model_path)

    def predict(self, df: pd.DataFrame) -> float:
        # التوقع باستخدام الـ Pipeline المُدرّب
        pred_log = self.model.predict(df)
        # تحويل السعر من Log Scale إلى القيم الفعلية
        pred_actual = np.expm1(pred_log)[0]
        return float(pred_actual)