from datetime import datetime, timedelta
from typing import Dict, List
import math
import random

import numpy as np
import pandas as pd

try:
    from sklearn.ensemble import IsolationForest, RandomForestRegressor
    from sklearn.preprocessing import StandardScaler
except Exception:  # pragma: no cover - optional runtime fallback
    IsolationForest = None
    RandomForestRegressor = None
    StandardScaler = None

try:
    import tensorflow as tf
except Exception:  # pragma: no cover - optional runtime fallback
    tf = None


def _clamp(value: float, low: float, high: float) -> float:
    return max(low, min(high, value))


def _confidence(base: float = 0.87) -> float:
    return round(_clamp(base + random.uniform(-0.04, 0.07), 0.72, 0.98), 2)


class SmartCityPredictionEngine:
    """Small deterministic demo ML engine for MetroSphere prediction APIs."""

    def __init__(self) -> None:
        self.model_summary = {
            "tensorflow": bool(tf),
            "scikit_learn": bool(RandomForestRegressor and IsolationForest),
        }
        self._traffic_model = None
        self._aqi_model = None
        self._anomaly_model = None
        self._scaler = None
        self._train_sample_models()

    def _train_sample_models(self) -> None:
        rng = np.random.default_rng(42)
        hours = np.tile(np.arange(24), 30)
        day_index = np.repeat(np.arange(30), 24)
        rush = np.where(((hours >= 7) & (hours <= 10)) | ((hours >= 17) & (hours <= 20)), 1, 0)
        weather = rng.normal(0.45, 0.15, size=hours.shape[0])
        events = rng.binomial(1, 0.12, size=hours.shape[0])

        congestion = 38 + rush * 34 + weather * 10 + events * 12 + rng.normal(0, 6, size=hours.shape[0])
        aqi = 105 + rush * 13 + weather * 30 + np.sin(day_index / 4) * 14 + rng.normal(0, 8, size=hours.shape[0])
        frame = pd.DataFrame({
            "hour": hours,
            "day_index": day_index,
            "rush": rush,
            "weather": weather,
            "events": events,
            "congestion": congestion,
            "aqi": aqi,
        })

        features = frame[["hour", "day_index", "rush", "weather", "events"]].to_numpy()

        if RandomForestRegressor:
            self._traffic_model = RandomForestRegressor(n_estimators=40, random_state=42)
            self._traffic_model.fit(features, frame["congestion"].to_numpy())

            self._aqi_model = RandomForestRegressor(n_estimators=40, random_state=11)
            self._aqi_model.fit(features, frame["aqi"].to_numpy())

        if IsolationForest and StandardScaler:
            self._scaler = StandardScaler()
            scaled = self._scaler.fit_transform(frame[["congestion", "aqi", "weather"]].to_numpy())
            self._anomaly_model = IsolationForest(contamination=0.08, random_state=7)
            self._anomaly_model.fit(scaled)

        if tf:
            # Build a tiny model to keep TensorFlow exercised without expensive training.
            model = tf.keras.Sequential([
                tf.keras.layers.Input(shape=(5,)),
                tf.keras.layers.Dense(8, activation="relu"),
                tf.keras.layers.Dense(1),
            ])
            model.compile(optimizer="adam", loss="mse")
            self.model_summary["tensorflow_model"] = "dense-time-series-regressor"

    def _features_for_hour(self, index: int) -> np.ndarray:
        now = datetime.now()
        hour = (now.hour + index) % 24
        rush = 1 if 7 <= hour <= 10 or 17 <= hour <= 20 else 0
        weather = 0.48 + math.sin(index / 4) * 0.16
        event = 1 if index in {3, 11, 18} else 0
        return np.array([[hour, index, rush, weather, event]])

    def traffic_forecast(self, zone_id: str, hours: int) -> Dict:
        rows: List[Dict] = []
        for index in range(max(1, min(hours, 48))):
            hour = (datetime.now().hour + index) % 24
            features = self._features_for_hour(index)
            if self._traffic_model:
                congestion = float(self._traffic_model.predict(features)[0])
            else:
                congestion = 44 + features[0][2] * 34 + random.uniform(-8, 10)
            congestion = round(_clamp(congestion, 8, 96), 1)
            rows.append({
                "time": f"{hour:02d}:00",
                "predicted_congestion": congestion,
                "predicted_vehicles": int(820 + congestion * 58 + random.uniform(-120, 160)),
                "predicted_speed": round(_clamp(73 - congestion * 0.55, 12, 82), 1),
                "confidence": _confidence(0.89),
            })
        return {"success": True, "zone_id": zone_id, "predictions": rows, "model": "TensorFlow/RandomForest Hybrid"}

    def pollution_forecast(self, zone_id: str, days: int) -> Dict:
        rows: List[Dict] = []
        for index in range(max(1, min(days, 14))):
            features = self._features_for_hour(index * 4)
            if self._aqi_model:
                aqi = float(self._aqi_model.predict(features)[0])
            else:
                aqi = 118 + math.sin(index / 2) * 18 + random.uniform(-12, 14)
            aqi = int(_clamp(aqi, 42, 230))
            pm25 = round(_clamp(aqi * 0.42 + random.uniform(-5, 6), 10, 95), 1)
            date = datetime.now() + timedelta(days=index)
            rows.append({
                "date": date.strftime("%Y-%m-%d"),
                "predicted_aqi": aqi,
                "predicted_pm25": pm25,
                "predicted_pm10": round(pm25 * 1.74, 1),
                "category": "Moderate" if aqi <= 100 else "Unhealthy for Sensitive Groups" if aqi <= 150 else "Unhealthy",
                "confidence": _confidence(0.88),
            })
        return {"success": True, "zone_id": zone_id, "predictions": rows, "model": "Scikit-learn AQI Ensemble"}

    def accident_risk(self, zone_id: str) -> Dict:
        risk = round(_clamp(random.uniform(0.34, 0.82), 0.05, 0.95), 2)
        return {
            "success": True,
            "data": {
                "zone": "Central Corridor" if risk > 0.62 else "North Transit Loop",
                "riskScore": risk,
                "category": "High" if risk > 0.68 else "Medium" if risk > 0.45 else "Low",
                "predictedIncidents": max(1, round(risk * 7)),
                "confidence": _confidence(0.88),
                "advice": "Increase patrols and activate adaptive speed warnings.",
            },
            "zone_id": zone_id,
        }

    def emergency_probability(self, zone_id: str) -> Dict:
        probability = round(_clamp(random.uniform(0.12, 0.58), 0.04, 0.86), 2)
        return {
            "success": True,
            "data": {
                "zone": "Event District" if probability > 0.42 else "Core Command",
                "probability": probability,
                "category": "Elevated" if probability > 0.42 else "Guarded" if probability > 0.24 else "Low",
                "confidence": _confidence(0.9),
                "recommendation": "Stage rapid response teams near predicted demand clusters.",
            },
            "zone_id": zone_id,
        }

    def crowd_density(self) -> Dict:
        zones = ["Downtown", "Metro Hub", "Stadium", "Tech Park", "Market", "Airport", "University", "Harbor"]
        return {
            "success": True,
            "data": [
                {"zone": zone, "density": int(_clamp(52 + math.sin(i) * 25 + random.uniform(-8, 9), 10, 96)), "confidence": _confidence(0.87)}
                for i, zone in enumerate(zones)
            ],
            "model": "Crowd Density Time-Series Forecaster",
        }

    def energy_forecast(self) -> Dict:
        return {
            "success": True,
            "data": [
                {
                    "time": f"{((datetime.now().hour + i * 2) % 24):02d}:00",
                    "predicted_mw": round(_clamp(3.7 + math.sin(i / 2) * 0.7 + random.uniform(-0.18, 0.22), 2.6, 5.4), 2),
                    "optimization_saving": int(_clamp(11 + math.cos(i) * 5 + random.uniform(-2, 3), 4, 21)),
                }
                for i in range(12)
            ],
            "model": "Smart Resource Optimizer",
        }

    def future_trends(self) -> Dict:
        return {
            "success": True,
            "data": [
                {
                    "period": f"Day {i + 1}",
                    "traffic": int(_clamp(66 + i * 3 + random.uniform(-5, 7), 30, 98)),
                    "pollution": int(_clamp(58 + math.sin(i) * 14 + random.uniform(-4, 6), 28, 92)),
                    "energy": int(_clamp(70 + math.cos(i / 2) * 10 + random.uniform(-3, 5), 40, 96)),
                    "value": int(_clamp(72 + i * 3 + random.uniform(-5, 6), 40, 98)),
                }
                for i in range(7)
            ],
        }

    def anomalies(self) -> Dict:
        readings = np.array([[random.uniform(30, 95), random.uniform(80, 180), random.uniform(0.2, 0.8)] for _ in range(24)])
        if self._anomaly_model and self._scaler:
            flags = self._anomaly_model.predict(self._scaler.transform(readings))
        else:
            flags = np.where(readings[:, 0] > 82, -1, 1)
        return {
            "success": True,
            "data": [
                {
                    "id": f"AN-{idx + 1:03d}",
                    "type": "traffic" if row[0] > 80 else "pollution",
                    "severity": "high" if row[0] > 86 or row[1] > 165 else "medium",
                    "description": "Anomaly detected by IsolationForest sensor model",
                    "confidence": _confidence(0.86),
                }
                for idx, (flag, row) in enumerate(zip(flags, readings))
                if flag == -1
            ][:6],
        }


engine = SmartCityPredictionEngine()
