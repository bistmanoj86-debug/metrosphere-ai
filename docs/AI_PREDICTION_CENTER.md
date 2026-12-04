# MetroSphere AI Prediction Center

The AI Prediction Center is integrated into the existing MetroSphere AI stack:

- `ai-services/` runs FastAPI prediction endpoints powered by TensorFlow and Scikit-learn sample models.
- `backend/routes/aiRoutes.js` normalizes AI responses, persists prediction data to MongoDB, and exposes `/api/ai/*` routes.
- `backend/sockets/socketHandler.js` streams live `ai_prediction_update` and `ai_alert` events to the existing Socket.IO channel.
- `frontend/src/pages/AIAnalytics.tsx` renders the live prediction dashboard with Recharts and Framer Motion.

## Local Setup

```bash
cd backend
npm install

cd ../frontend
npm install

cd ../ai-services
venv\Scripts\python.exe -m pip install -r requirements.txt
```

## Run Locally

Start MongoDB first, then run:

```bash
cd ai-services
venv\Scripts\python.exe -m uvicorn main:app --host 127.0.0.1 --port 8000

cd ../backend
npm run start

cd ../frontend
npm run dev
```

Default URLs:

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`
- AI service: `http://localhost:8000`

## Docker

```bash
docker compose up --build
```

The compose stack includes frontend, backend, AI services, MongoDB, Redis, Kafka, and Nginx. The backend is configured with `AI_SERVICE_URL=http://ai-services:8000`.

## Mongo Collections

The backend writes AI records to:

- `predictions`
- `ai_analytics`
- `traffic_forecasts`
- `pollution_forecasts`
- `emergency_predictions`
