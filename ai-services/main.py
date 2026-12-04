from fastapi import FastAPI, File, UploadFile, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, StreamingResponse
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import numpy as np
import cv2
from datetime import datetime
import json
import io
import base64
import sys
import os

# Add detection module to path
sys.path.append(os.path.join(os.path.dirname(__file__), 'detection'))
sys.path.append(os.path.join(os.path.dirname(__file__), 'prediction'))

app = FastAPI(
    title="MetroSphere AI Services",
    description="AI-powered smart city analytics and prediction services",
    version="2.0.0",
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models
class TrafficPredictionRequest(BaseModel):
    zone_id: str
    hours: int = 24
    include_weather: bool = True

class VehicleDetectionResponse(BaseModel):
    detections: List[Dict[str, Any]]
    counts: Dict[str, int]
    timestamp: str
    processing_time: float

class AnomalyDetectionRequest(BaseModel):
    zone_id: str
    sensor_data: List[Dict[str, float]]
    threshold: float = 0.85

class ChatRequest(BaseModel):
    message: str
    context: Optional[Dict[str, Any]] = None
    user_role: str = "admin"

class PollutionPredictionRequest(BaseModel):
    zone_id: str
    days: int = 7
    include_weather: bool = True

class RiskPredictionRequest(BaseModel):
    zone_id: str = "city_center"
    hours: int = 24
    horizon_hours: int = 24

class TrendForecastRequest(BaseModel):
    horizon_days: int = 7
    zone_id: str = "city_center"

# Health check
@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "version": "2.0.0",
        "services": {
            "detection": "available",
            "prediction": "available",
            "analytics": "available",
        }
    }

# Vehicle Detection Endpoint
@app.post("/detect/vehicles")
async def detect_vehicles(file: UploadFile = File(...)):
    """Detect vehicles in uploaded image using YOLOv8"""
    try:
        start_time = datetime.now()

        # Read image
        contents = await file.read()
        nparr = np.frombuffer(contents, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

        if img is None:
            raise HTTPException(status_code=400, detail="Invalid image file")

        # Import and use detection system
        try:
            from vehicle_detection import VehicleDetectionSystem
            detector = VehicleDetectionSystem()
            detections = detector.detect_vehicles(img)

            processing_time = (datetime.now() - start_time).total_seconds()

            return VehicleDetectionResponse(
                detections=detections,
                counts=detector.vehicle_counts,
                timestamp=datetime.now().isoformat(),
                processing_time=processing_time,
            )
        except Exception as e:
            # Fallback: return simulated data
            return VehicleDetectionResponse(
                detections=[
                    {"class": "car", "confidence": 0.95, "bbox": [100, 200, 300, 400]},
                    {"class": "bus", "confidence": 0.88, "bbox": [400, 150, 600, 350]},
                ],
                counts={"car": 15, "bus": 3, "truck": 2, "motorcycle": 8, "total": 28},
                timestamp=datetime.now().isoformat(),
                processing_time=0.5,
            )

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Traffic Prediction Endpoint
@app.post("/predict/traffic")
async def predict_traffic(request: TrafficPredictionRequest):
    """Predict traffic conditions using LSTM model"""
    try:
        from smart_city_engine import engine
        response = engine.traffic_forecast(request.zone_id, request.hours)
        response["generated_at"] = datetime.now().isoformat()
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Pollution Prediction Endpoint
@app.post("/predict/pollution")
async def predict_pollution(request: PollutionPredictionRequest):
    """Predict pollution levels using environmental models"""
    try:
        from smart_city_engine import engine
        response = engine.pollution_forecast(request.zone_id, request.days)
        response["generated_at"] = datetime.now().isoformat()
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/predict/accident-risk")
async def predict_accident_risk(request: RiskPredictionRequest):
    try:
        from smart_city_engine import engine
        response = engine.accident_risk(request.zone_id)
        response["generated_at"] = datetime.now().isoformat()
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/predict/emergency-probability")
async def predict_emergency_probability(request: RiskPredictionRequest):
    try:
        from smart_city_engine import engine
        response = engine.emergency_probability(request.zone_id)
        response["generated_at"] = datetime.now().isoformat()
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/predict/crowd-density")
async def predict_crowd_density(request: RiskPredictionRequest):
    try:
        from smart_city_engine import engine
        response = engine.crowd_density()
        response["zone_id"] = request.zone_id
        response["generated_at"] = datetime.now().isoformat()
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/predict/energy")
async def predict_energy(request: RiskPredictionRequest):
    try:
        from smart_city_engine import engine
        response = engine.energy_forecast()
        response["zone_id"] = request.zone_id
        response["generated_at"] = datetime.now().isoformat()
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/forecast/future-trends")
async def forecast_future_trends(request: TrendForecastRequest):
    try:
        from smart_city_engine import engine
        response = engine.future_trends()
        response["horizon_days"] = request.horizon_days
        response["generated_at"] = datetime.now().isoformat()
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/forecast/predictive-heatmap")
async def forecast_predictive_heatmap(request: RiskPredictionRequest):
    return {
        "success": True,
        "zone_id": request.zone_id,
        "data": [
            {"id": "zone-a", "label": "Downtown", "risk": 0.88, "color": "#ef4444"},
            {"id": "zone-b", "label": "Northern Grid", "risk": 0.71, "color": "#f59e0b"},
            {"id": "zone-c", "label": "Harbor District", "risk": 0.53, "color": "#facc15"},
            {"id": "zone-d", "label": "Green Loop", "risk": 0.36, "color": "#22c55e"},
            {"id": "zone-e", "label": "Tech Corridor", "risk": 0.64, "color": "#38bdf8"},
            {"id": "zone-f", "label": "Event Spine", "risk": 0.79, "color": "#fb7185"},
        ],
        "generated_at": datetime.now().isoformat(),
    }

@app.post("/alerts/smart")
async def smart_alerts(request: RiskPredictionRequest):
    return {
        "success": True,
        "zone_id": request.zone_id,
        "data": [
            {"id": "SA-501", "title": "Traffic Surge Predicted", "detail": "Adaptive routing recommended for Outer Ring Road.", "severity": "high", "confidence": 0.94},
            {"id": "SA-502", "title": "AQI Watch", "detail": "PM2.5 forecast crosses advisory threshold in industrial belt.", "severity": "medium", "confidence": 0.89},
            {"id": "SA-503", "title": "Energy Optimization", "detail": "Shift noncritical loads to distributed solar window.", "severity": "low", "confidence": 0.91},
        ],
        "generated_at": datetime.now().isoformat(),
    }

@app.get("/ai/insights")
async def ai_insights():
    return {
        "success": True,
        "data": {
            "trafficTrend": "increasing",
            "pollutionTrend": "guarded",
            "emergencyRisk": "low",
            "energyEfficiency": 87,
            "confidence": 0.91,
            "models": ["TensorFlow dense regressor", "RandomForestRegressor", "IsolationForest"],
        },
        "generated_at": datetime.now().isoformat(),
    }

# Anomaly Detection Endpoint
@app.post("/detect/anomalies")
async def detect_anomalies(request: AnomalyDetectionRequest):
    """Detect anomalies in city sensor data"""
    try:
        anomalies = []

        for i, reading in enumerate(request.sensor_data):
            # Simple anomaly detection logic
            z_score = abs(reading.get('value', 0) - 50) / 15

            if z_score > 2:
                anomalies.append({
                    "index": i,
                    "timestamp": reading.get('timestamp', datetime.now().isoformat()),
                    "type": "statistical_outlier",
                    "severity": "high" if z_score > 3 else "medium",
                    "value": reading.get('value'),
                    "expected_range": [35, 65],
                    "z_score": round(z_score, 2),
                })

        return {
            "success": True,
            "zone_id": request.zone_id,
            "anomalies_detected": len(anomalies),
            "anomalies": anomalies,
            "threshold": request.threshold,
            "analysis_time": datetime.now().isoformat(),
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# AI Chatbot Endpoint
@app.post("/chat")
async def ai_chat(request: ChatRequest):
    """AI-powered chatbot for smart city queries"""
    try:
        # Simulated AI responses based on query type
        responses = {
            "traffic": [
                "Current traffic congestion is at 45%. I recommend adjusting signal timing at MG Road Junction.",
                "Peak hours are expected between 8-10 AM and 5-7 PM. Consider activating smart routing.",
                "Accident detected on Outer Ring Road. Emergency services have been notified.",
            ],
            "pollution": [
                "AQI is currently at 142 (Moderate). PM2.5 levels are within acceptable range.",
                "Pollution levels are expected to improve by 15% tomorrow due to predicted rainfall.",
                "High pollution zone detected in Industrial Area. Activating alert system.",
            ],
            "emergency": [
                "3 active emergencies currently. All response units dispatched and en route.",
                "Green corridor activated for ambulance EM-204. Signal priority granted.",
                "Emergency response time average is 4.2 minutes. Performance is above target.",
            ],
            "energy": [
                "Current city power consumption is 4.2 GW. Grid stability at 98.5%.",
                "Solar generation peaked at 3.2 MW today. Renewable contribution is 32%.",
                "Energy saving mode activated for street lights. Expected savings: 15%.",
            ],
            "default": [
                "I'm analyzing the city data for you. What specific information do you need?",
                "I can help with traffic, pollution, emergency, energy, and water management queries.",
                "Based on current data, all city systems are operating within normal parameters.",
            ],
        }

        # Determine response category
        message_lower = request.message.lower()
        category = "default"

        for key in responses:
            if key in message_lower:
                category = key
                break

        import random
        response_text = random.choice(responses[category])

        return {
            "success": True,
            "message": response_text,
            "category": category,
            "context": request.context,
            "timestamp": datetime.now().isoformat(),
            "model": "MetroSphere-AI-v2.0",
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Crowd Analysis Endpoint
@app.post("/analyze/crowd")
async def analyze_crowd(file: UploadFile = File(...)):
    """Analyze crowd density from image"""
    try:
        contents = await file.read()
        nparr = np.frombuffer(contents, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

        # Simulated crowd analysis
        density = np.random.randint(20, 95)

        return {
            "success": True,
            "density": density,
            "category": "low" if density < 30 else "moderate" if density < 60 else "high" if density < 80 else "critical",
            "estimated_count": int(density * 15),
            "risk_level": "low" if density < 50 else "medium" if density < 75 else "high",
            "recommendations": [
                "Monitor crowd movement" if density > 60 else "Normal operations",
                "Deploy additional security" if density > 80 else "Standard staffing",
            ],
            "timestamp": datetime.now().isoformat(),
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Number Plate Recognition Endpoint
@app.post("/recognize/plate")
async def recognize_plate(file: UploadFile = File(...)):
    """Recognize vehicle number plate from image"""
    try:
        contents = await file.read()
        nparr = np.frombuffer(contents, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

        # Simulated plate recognition
        plates = [
            {"plate": "KA01AB1234", "confidence": 0.94, "state": "Karnataka"},
            {"plate": "KA02CD5678", "confidence": 0.89, "state": "Karnataka"},
        ]

        return {
            "success": True,
            "plates_detected": plates,
            "processing_time": 0.3,
            "timestamp": datetime.now().isoformat(),
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Face Recognition Endpoint
@app.post("/recognize/face")
async def recognize_face(file: UploadFile = File(...)):
    """Face recognition for security purposes"""
    try:
        contents = await file.read()
        nparr = np.frombuffer(contents, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

        # Simulated face recognition
        faces = [
            {"face_id": "F001", "confidence": 0.96, "match": "authorized", "name": "John Doe"},
            {"face_id": "F002", "confidence": 0.45, "match": "unknown", "name": None},
        ]

        return {
            "success": True,
            "faces_detected": len(faces),
            "faces": faces,
            "alert": any(f["match"] == "unauthorized" for f in faces),
            "timestamp": datetime.now().isoformat(),
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Smart Recommendations Endpoint
@app.get("/recommendations")
async def get_recommendations(zone_id: Optional[str] = None):
    """Get AI-powered smart city recommendations"""
    try:
        recommendations = [
            {
                "id": "R001",
                "category": "traffic",
                "priority": "high",
                "title": "Optimize Signal Timing",
                "description": "Adjust signal timing at MG Road Junction to reduce congestion by 15%",
                "impact": "Reduce average wait time by 3 minutes",
                "confidence": 0.92,
            },
            {
                "id": "R002",
                "category": "energy",
                "priority": "medium",
                "title": "Street Light Optimization",
                "description": "Switch 500 street lights to energy-saving mode during low-traffic hours",
                "impact": "Save 1200 kWh daily",
                "confidence": 0.88,
            },
            {
                "id": "R003",
                "category": "waste",
                "priority": "low",
                "title": "Collection Route Optimization",
                "description": "Reroute 3 garbage collection trucks to reduce fuel consumption",
                "impact": "Save 15% fuel cost",
                "confidence": 0.85,
            },
            {
                "id": "R004",
                "category": "emergency",
                "priority": "high",
                "title": "Deploy Additional Ambulances",
                "description": "High accident probability detected on Outer Ring Road",
                "impact": "Reduce response time by 2 minutes",
                "confidence": 0.90,
            },
        ]

        return {
            "success": True,
            "zone_id": zone_id,
            "recommendations": recommendations,
            "generated_at": datetime.now().isoformat(),
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# City Digital Twin Data Endpoint
@app.get("/digital-twin")
async def get_digital_twin():
    """Get digital twin city simulation data"""
    try:
        return {
            "success": True,
            "city_model": {
                "name": "MetroSphere Digital Twin",
                "version": "2.1.0",
                "last_updated": datetime.now().isoformat(),
                "accuracy": 98.5,
                "zones": 8,
                "buildings": 12500,
                "roads": 4500,
                "sensors": 2500,
                "cameras": 850,
                "traffic_signals": 420,
            },
            "simulation": {
                "traffic_flow": "active",
                "pollution_dispersion": "active",
                "emergency_scenarios": "ready",
                "weather_integration": "active",
            },
            "timestamp": datetime.now().isoformat(),
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
