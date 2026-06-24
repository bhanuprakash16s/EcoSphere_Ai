"""
FastAPI Backend for EcoSphere AI.
Exposes ML pipelines via REST endpoints.
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
from typing import List, Dict, Any

from src.data.loader import load_dataset
from src.models.aqi_model import AQIPredictor
from src.models.energy_model import EnergyForecaster
from src.models.waste_model import WasteOptimizer
from src.rag.vector_search import SustainabilityAssistant
from src.models.carbon_model import CarbonCalculator
from src.models.alert_model import AlertSystem
from src.config import settings

app = FastAPI(
    title="EcoSphere AI API",
    description="REST API for Urban Sustainability Models",
    version="0.1.0"
)

# Allow CORS for Vite frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Change this in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pre-load/Initialize models globally to avoid reloading per request
aqi_model = AQIPredictor()
energy_model = EnergyForecaster()
waste_optimizer = WasteOptimizer(n_clusters=5)
carbon_calculator = CarbonCalculator()
alert_system = AlertSystem()
assistant = None

@app.on_event("startup")
async def startup_event():
    global assistant
    
    # Train Prophet model once at startup
    try:
        df = load_dataset("energy_data.csv", "energy")
        energy_model.train(df)
        print("Energy Prophet model trained successfully.")
    except Exception as e:
        print(f"Warning: Could not train Energy model: {e}")

    try:
        assistant = SustainabilityAssistant()
        assistant.initialize_db()
    except Exception as e:
        print(f"Warning: Could not initialize AI Assistant: {e}")

@app.get("/")
def read_root():
    return {"status": "ok", "message": "EcoSphere AI API is running."}

@app.get("/api/aqi/predict")
def predict_aqi(lat: float = None, lon: float = None):
    try:
        if lat is not None and lon is not None:
            import requests
            # Open-Meteo free tier AQI API
            url = f"https://air-quality-api.open-meteo.com/v1/air-quality?latitude={lat}&longitude={lon}&current=european_aqi,pm10,pm2_5,nitrogen_dioxide"
            resp = requests.get(url)
            if resp.status_code == 200:
                data = resp.json()
                current = data.get("current", {})
                
                return {
                    "status": "success",
                    "live": True,
                    "latest": {
                        "aqi_value": current.get("european_aqi", 50),
                        "pm25": current.get("pm2_5", 15),
                        "pm10": current.get("pm10", 20),
                        "no2": current.get("nitrogen_dioxide", 10),
                        "date": current.get("time", "Now")
                    }
                }
                
        # Fallback to static CSV dataset if no coords provided
        df = load_dataset("aqi_data.csv", "aqi")
        latest = df.iloc[-1].to_dict()
        return {
            "status": "success",
            "live": False,
            "latest": {
                "aqi_value": latest['aqi_value'],
                "pm25": latest['pm25'],
                "pm10": latest['pm10'],
                "no2": latest['no2'],
                "date": str(latest['date'])
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/energy/forecast")
def forecast_energy(periods: int = 30):
    try:
        # Model is already trained during startup
        forecast_df = energy_model.predict(periods=periods)
        
        # Convert to records for JSON serialization
        future = forecast_df.tail(periods)
        
        return {
            "status": "success",
            "forecast": [
                {
                    "date": str(row['ds']),
                    "predicted": row['yhat'],
                    "lower": row['yhat_lower'],
                    "upper": row['yhat_upper']
                }
                for _, row in future.iterrows()
            ]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/waste/optimize")
def optimize_waste():
    try:
        df = load_dataset("waste_data.csv", "waste")
        optimized_df = waste_optimizer.optimize_routes(df)
        
        return {
            "status": "success",
            "routes": optimized_df.to_dict(orient="records")
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

class ChatRequest(BaseModel):
    question: str

@app.post("/api/chat")
def chat_assistant(request: ChatRequest):
    if assistant is None:
        raise HTTPException(status_code=500, detail="AI Assistant not initialized. Check API Key.")
        
    try:
        response = assistant.query(request.question)
        return {
            "status": "success",
            "answer": response["answer"],
            "context": response["context"]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/insights/awareness")
def get_awareness_insight():
    if assistant is None:
        raise HTTPException(status_code=500, detail="AI Assistant not initialized. Check API Key.")
    try:
        insight = assistant.generate_awareness_insight()
        return {"status": "success", "insight": insight}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/insights/recommendations")
def get_recommendations(context: str = ""):
    if assistant is None:
        raise HTTPException(status_code=500, detail="AI Assistant not initialized. Check API Key.")
    try:
        recommendations = assistant.generate_data_driven_recommendations(context)
        return {"status": "success", "recommendations": recommendations}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

class CarbonRequest(BaseModel):
    electricity_kwh: float
    transport_km: float
    waste_kg: float

@app.post("/api/carbon/calculate")
def calculate_carbon(request: CarbonRequest):
    try:
        result = carbon_calculator.calculate_footprint(
            request.electricity_kwh, 
            request.transport_km, 
            request.waste_kg
        )
        return {"status": "success", "data": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/alerts")
def get_alerts():
    try:
        alerts = alert_system.get_active_alerts()
        return {"status": "success", "alerts": alerts}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
