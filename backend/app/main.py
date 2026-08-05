from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes.prediction import router as prediction_router
from app.services.inference import ModelInference
from app.core.config import settings

@asynccontextmanager
async def lifespan(app: FastAPI):
    # تحميل الموديل عند بداية التشغيل فقط (Startup)
    app.state.model = ModelInference(settings.MODEL_PATH)
    yield

app = FastAPI(title=settings.PROJECT_NAME, lifespan=lifespan)

# ضبط الـ CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(prediction_router)