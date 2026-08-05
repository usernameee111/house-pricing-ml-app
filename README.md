# 🏡 End-to-End House Price Prediction ML Web Application

<p align="center">
  <b>A production-ready, full-stack Machine Learning web application designed to predict real estate property prices in India.</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.11%2B-blue?style=for-the-badge&logo=python" alt="Python">
  <img src="https://img.shields.io/badge/FastAPI-0.100%2B-009688?style=for-the-badge&logo=fastapi" alt="FastAPI">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-Ready-3178C6?style=for-the-badge&logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/Scikit--Learn-Pipeline-F7931E?style=for-the-badge" alt="Scikit-Learn">
</p>

---

<p align="center">
  <b>Developed with ❤️ by:</b><br>
  <b>  Eng. Shams Maher Goda</b> • <b>Eng. Sherouk Mohamed Eissa</b> 

---

## 🌟 Project Overview

This project represents a complete, end-to-end Machine Learning lifecycle implementation—transitioning smoothly from raw, messy real estate data to a robust trained regression model, served seamlessly via a high-performance FastAPI backend, and visualized through a modern, responsive React & TypeScript frontend interface.

---

## 📐 Architecture Overview

```text
┌─────────────────┐       HTTP POST /predict       ┌──────────────────┐
│  React Frontend │ ──────────────────────────────>│ FastAPI Backend  │
│  (Vite + TS)    │                                │  (Pydantic Valid)│
└─────────────────┘                                └────────┬─────────┘
         ▲                                                  │
         │ Displays Form Results                            ▼ Runs Pipeline
         └─────────────────────────────────── [ Scikit-Learn Model .pkl ]

```

---

## 🛠️ Tech Stack & Prerequisites

* **Core Language:** Python 3.11+, TypeScript, JavaScript


* **Data Science & ML:** Pandas, NumPy, Scikit-Learn (Pipeline, ColumnTransformer), Matplotlib, Seaborn, Joblib


* **Backend Framework:** FastAPI, Uvicorn, Pydantic, Pydantic-Settings, Pytest


* **Frontend Framework:** React, Vite, React Router, Modern CSS Grid & Flexbox


* **Tools & Version Control:** Git, GitHub, Kaggle API



---

## 📂 Project Structure

```text
house-price-project/
├── backend/
│   ├── app/
│   │   ├── api/routes/prediction.py       # API endpoints (/health, /predict)
│   │   ├── core/config.py                 # Environment configurations
│   │   ├── data/locations.json            # Exported locations dropdown list
│   │   ├── main.py                        # FastAPI app setup, CORS, lifespan
│   │   ├── schemas/prediction.py          # Pydantic request/response models
│   │   ├── services/
│   │   │   ├── inference.py               # Model loading and prediction logic
│   │   │   └── preprocessing.py           # DataFrame builder wrapper
│   │   └── utils/logging_config.py        # Logging utility setup
│   ├── models/house_pricing_best_model.pkl # Trained Scikit-Learn Pipeline model
│   ├── tests/test_prediction.py           # Pytest unit tests
│   ├── requirements.txt                   # Pinned Python dependencies
│   ├── Dockerfile                         # Backend Docker container file
│   └── .env.example                       # Sample environment variables
│
├── frontend/
│   ├── src/
│   │   ├── api/predictionClient.ts        # Fetch wrapper with API base URL
│   │   ├── components/PredictionForm.tsx  # Responsive form with input validations
│   │   ├── pages/
│   │   │   ├── HomePage.tsx               # Main prediction view with modern UI
│   │   │   ├── ResultPage.tsx             # Price display page
│   │   │   └── NotFoundPage.tsx           # 404 handler
│   │   ├── types/prediction.ts            # TypeScript interfaces
│   │   ├── App.tsx                        # Router setup
│   │   └── locations.json                 # Locations source
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── .env.example
│
├── images/                                
│   ├── homepage.png
│   └── resultpage.png
│
├── notebooks/
│   ├── data/                              # Raw dataset storage (house_prices.csv)
│   └── house_price_model.ipynb            # Complete EDA, cleaning, & training notebook
│
└── README.md

```

---

## 📊 Phase 1 & 2: Dataset & Machine Learning Pipeline

* **Dataset Source:** [Kaggle - House Price by Juhi Bhojani](https://www.kaggle.com/datasets/juhibhojani/house-price) (~187,000 real property listings from India).


* **Exploratory Data Analysis (EDA):** Visualized target price distributions (using logarithmic scales), analyzed price vs. carpet area correlations, and mapped top locations and furnishing statuses.


* **Data Cleaning & Feature Engineering:**
1. *Price Parsing:* Converted textual amount string representations (e.g., "42 Lac", "1.2 Cr") into exact numerical values.


2. *Area Normalization:* Extracted square footage metrics from unstructured text.


3. *High-Cardinality Handling:* Retained top locations and grouped rare ones into an `"other"` category before encoding.


4. *Outlier Filtering:* Dropped extreme price-per-sqft values outside the 1st and 99th percentiles.




* **Pipeline Integration:** Built an integrated `scikit-learn` Pipeline containing numerical imputers/scalers and categorical encoders to prevent data leakage and simplify deployment.



---

## 📈 Model Evaluation Metrics

| Model | MAE | RMSE | $R^2$ Score |
| --- | --- | --- | --- |
| Linear Regression (Baseline) | 31.5 | 65.29 | 0.7883 |
| **Random Forest Regressor (Selected)** | 10.67 | 41.84 | 0.9130 |

* **Selection Justification:** Random Forest effectively captures complex, non-linear interactions across high-cardinality categorical parameters and multi-variable structural housing features.

---

## ⚙️ Setup & Installation Guide

### 1. Clone the Repository

```bash
git clone https://github.com/usernameee111/house-pricing-ml-app.git
cd house-price-project

```
### 2. Generate the Model (Required before running backend)
Since the trained model file (`.pkl`) is excluded from Git tracking due to file size limits, you must generate it locally:
1. Navigate to the `notebooks/` directory and open the training notebook:
   ```bash
   cd notebooks
   jupyter notebook house_price_model.ipynb

```

1. Run all cells from top to bottom (**Kernel -> Restart & Run All**).


2. This will preprocess the data, train the Random Forest pipeline, and automatically save the trained model into `backend/models/house_pricing_best_model.pkl` alongside exporting the `locations.json` file.

```
### 2. Backend Configuration

```bash
cd backend
python -m venv .venv
# Activate Virtual Environment:
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate

pip install -r requirements.txt

```

Create a `.env` file inside `backend/` based on `.env.example`:

```env
PORT=8000

```

Run the FastAPI server:

```bash
uvicorn app.main:app --reload

```

Access interactive API documentation at `http://localhost:8000/docs`.

### 3. Frontend Configuration

Open a separate terminal window:

```bash
cd frontend
npm install

```

Create a `.env` file inside `frontend/` based on `.env.example`:

```env
VITE_API_BASE_URL=http://localhost:8000

```

Run the development server:

```bash
npm run dev

```

Access the web app interface at `http://localhost:5173`.

---

## 🔌 API Reference & Endpoints

### 🟢 Health Check

* **GET** `/health`
* **Response:**
```json
{ "status": "ok" }

```



### 🔮 Predict Price

* **POST** `/predict`
* **Request Body Schema Example:**
```json
{
  "location_grouped": "Whitefield",
  "society_grouped": "Other",
  "carpet_area_sqft": 1200,
  "floor_num": 2,
  "bathroom": 2,
  "balcony": 1,
  "car_parking": 1,
  "Furnishing": "Semi-Furnished",
  "Transaction": "Resale",
  "Ownership": "Freehold",
  "facing": "East"
}

```


* **cURL Testing Command:**
```bash
curl -X 'POST' \
  'http://localhost:8000/predict' \
  -H 'accept: application/json' \
  -H 'Content-Type: application/json' \
  -d '{
  "location_grouped": "Whitefield",
  "society_grouped": "Other",
  "carpet_area_sqft": 1200,
  "floor_num": 2,
  "bathroom": 2,
  "balcony": 1,
  "car_parking": 1,
  "Furnishing": "Semi-Furnished",
  "Transaction": "Resale",
  "Ownership": "Freehold",
  "facing": "East"
}'

```



---

## 📸 Application Preview
 
### 🏠 Home Page & Prediction Form
![Home Page](images/homepage.png)

### 💰 Prediction Result Page
![Result Page](images/resultpage.png)

