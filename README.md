# MetroSphere AI 🏙️🤖

## Enterprise-Grade AI Smart City Management System

[![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)](https://semver.org)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)](https://nodejs.org)
[![React](https://img.shields.io/badge/react-18.2.0-61DAFB.svg)](https://reactjs.org)
[![Python](https://img.shields.io/badge/python-3.10%2B-blue.svg)](https://python.org)

> **A futuristic, AI-powered urban intelligence platform for smart city governance**

---

## 🌟 Features

### Core Modules (36 Integrated Systems)

| Module | Status | Technology |
|--------|--------|------------|
| 🤖 AI Smart Traffic Management | ✅ Active | YOLOv8 + LSTM |
| 🗺️ Live Map & GIS | ✅ Active | Leaflet.js + OpenStreetMap |
| ⚡ Real-Time Engine | ✅ Active | Socket.IO + WebSockets |
| 🔮 AI/ML Prediction Engine | ✅ Active | TensorFlow + XGBoost |
| 👁️ Computer Vision System | ✅ Active | OpenCV + YOLOv8 |
| 🚦 Smart Signal Control | ✅ Active | Reinforcement Learning |
| 🚨 Emergency Management | ✅ Active | Real-time Coordination |
| 🌬️ Pollution Monitoring | ✅ Active | IoT Sensors + OpenWeather |
| 📊 Smart City Dashboard | ✅ Active | Recharts + Chart.js |
| 🛡️ Admin Panel | ✅ Active | Role-Based Access |
| 🔐 Authentication & Security | ✅ Active | JWT + 2FA + RBAC |
| 📡 IoT Simulation | ✅ Active | Sensor Networks |
| 📈 Analytics & Reporting | ✅ Active | PDF + CSV Export |
| 🔔 Notification System | ✅ Active | Multi-channel Alerts |
| 🚁 Drone Surveillance | ✅ Active | WebRTC + YOLOv8 |
| 🏗️ Digital Twin | ✅ Active | 3D City Visualization |
| ⛓️ Blockchain Records | ✅ Active | Ethereum + Solidity |
| 👤 Face Recognition | ✅ Active | Deep Learning |
| 🅿️ Smart Parking | ✅ Active | AI Slot Detection |
| ⚡ Energy Management | ✅ Active | Smart Grid |
| 💧 Water Management | ✅ Active | Leak Detection |
| 🗑️ Waste Management | ✅ Active | Route Optimization |
| 🚌 Smart Transport | ✅ Active | Live Tracking |
| 🛣️ Smart Mobility AI | ✅ Active | Dijkstra + A* |
| 📝 Citizen Complaint Portal | ✅ Active | Geo-tagging |
| 🗣️ AI Voice Assistant | ✅ Active | Speech Recognition |
| 🌐 Multi-Language Support | ✅ Active | i18n |
| 📱 Edge AI Processing | ✅ Active | Local Inference |
| 🐳 Microservices | ✅ Active | Docker + Kubernetes |
| 💬 AI Chatbot | ✅ Active | OpenAI + LangChain |
| 📊 Big Data Streaming | ✅ Active | Kafka + Spark |
| 🌦️ Weather Intelligence | ✅ Active | OpenWeather API |
| 🔒 Cybersecurity Monitor | ✅ Active | Threat Detection |
| 🎯 AI Command Center | ✅ Active | Unified Monitoring |
| 🛰️ GIS & Satellite | ✅ Active | Satellite Overlays |
| 🏛️ Digital Governance | ✅ Active | Smart Services |

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    MetroSphere AI Platform                   │
├─────────────────────────────────────────────────────────────┤
│  Frontend (React 18 + Tailwind + Framer Motion)            │
│  ├─ Dashboard | Maps | Analytics | Admin | Settings        │
│  └─ Real-time Updates | Charts | Notifications | Chatbot   │
├─────────────────────────────────────────────────────────────┤
│  Backend (Node.js + Express + Socket.IO)                   │
│  ├─ REST APIs | Auth | Middleware | Services               │
│  └─ Real-time Engine | Event Broadcasting | WebSockets     │
├─────────────────────────────────────────────────────────────┤
│  AI Services (Python + FastAPI)                            │
│  ├─ YOLOv8 Detection | LSTM Prediction | Analytics        │
│  └─ Computer Vision | NLP | Forecasting | Edge Processing   │
├─────────────────────────────────────────────────────────────┤
│  Data Layer                                                │
│  ├─ MongoDB Atlas | Redis Cache | Kafka Streams            │
│  └─ S3 Storage | Blockchain | Time-series DB                │
└─────────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** >= 18.0.0
- **Python** >= 3.10
- **MongoDB** >= 6.0
- **Redis** >= 7.0
- **Docker** & **Docker Compose** (optional)

### Installation

#### 1. Clone the Repository

```bash
git clone https://github.com/metrosphere-ai/metrosphere.git
cd metrosphere
```

#### 2. Environment Setup

```bash
# Copy environment template
cp .env.example .env

# Edit .env with your configuration
nano .env
```

#### 3. Install Dependencies

```bash
# Backend
npm install

# Frontend
cd frontend && npm install

# AI Services
cd ai-services && pip install -r requirements.txt
```

#### 4. Start Services

```bash
# Using Docker Compose (Recommended)
docker-compose up -d

# Or manually
# Terminal 1: Start MongoDB & Redis
# Terminal 2: npm run dev (Backend)
# Terminal 3: cd frontend && npm run dev
# Terminal 4: cd ai-services && uvicorn main:app --reload
```

#### 5. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **AI Services**: http://localhost:8000
- **API Documentation**: http://localhost:5000/api-docs

---

## 📁 Project Structure

```
metrosphere-ai/
├── frontend/                 # React.js Frontend
│   ├── src/
│   │   ├── components/       # Reusable UI Components
│   │   ├── pages/            # Page Components
│   │   ├── layouts/          # Layout Components
│   │   ├── hooks/            # Custom React Hooks
│   │   ├── context/          # React Context Providers
│   │   ├── services/         # API Service Layer
│   │   ├── utils/            # Utility Functions
│   │   ├── charts/           # Chart Components
│   │   └── maps/             # Map Components
│   ├── public/               # Static Assets
│   └── package.json
│
├── backend/                  # Node.js Backend
│   ├── routes/               # API Route Definitions
│   ├── controllers/          # Request Controllers
│   ├── middleware/           # Express Middleware
│   ├── services/             # Business Logic
│   ├── models/               # MongoDB Models
│   ├── sockets/              # Socket.IO Handlers
│   ├── config/               # Configuration Files
│   └── utils/                # Utility Functions
│
├── ai-services/              # Python AI Services
│   ├── detection/            # YOLOv8 + OpenCV
│   ├── prediction/           # LSTM + XGBoost
│   ├── analytics/            # Data Analytics
│   ├── deep_learning/        # Deep Learning Models
│   ├── forecasting/          # Time Series Forecasting
│   └── surveillance/         # CCTV Analytics
│
├── infrastructure/             # DevOps & Deployment
│   ├── docker/               # Docker Configurations
│   ├── kubernetes/           # K8s Manifests
│   └── terraform/            # IaC Configurations
│
└── docs/                     # Documentation
```

---

## 🔧 Technology Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| React 18 | UI Framework |
| TypeScript | Type Safety |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Recharts | Data Visualization |
| Leaflet.js | Maps |
| Socket.IO Client | Real-time |
| Zustand | State Management |

### Backend
| Technology | Purpose |
|------------|---------|
| Node.js | Runtime |
| Express | Web Framework |
| Socket.IO | Real-time Engine |
| JWT | Authentication |
| MongoDB | Primary Database |
| Redis | Caching & Pub/Sub |
| Kafka | Event Streaming |

### AI/ML
| Technology | Purpose |
|------------|---------|
| Python 3.10 | AI Runtime |
| TensorFlow | Deep Learning |
| PyTorch | Neural Networks |
| YOLOv8 | Object Detection |
| OpenCV | Computer Vision |
| Scikit-learn | ML Algorithms |
| XGBoost | Gradient Boosting |
| LSTM | Time Series |

---

## 🔐 Security Features

- ✅ JWT Authentication with Refresh Tokens
- ✅ Role-Based Access Control (RBAC)
- ✅ Two-Factor Authentication (2FA)
- ✅ API Rate Limiting
- ✅ Input Sanitization (XSS, NoSQL Injection)
- ✅ Password Hashing (bcrypt)
- ✅ Session Management
- ✅ HTTPS/TLS Encryption
- ✅ Security Headers (Helmet)
- ✅ CORS Protection
- ✅ Audit Logging
- ✅ Blockchain-based Tamper-proof Records

---

## 📊 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login with credentials |
| GET | `/api/auth/verify` | Verify JWT token |
| POST | `/api/auth/refresh` | Refresh access token |
| POST | `/api/auth/2fa/enable` | Enable 2FA |

### Traffic Management
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/traffic/data` | Get traffic data |
| GET | `/api/traffic/congestion` | Congestion analysis |
| GET | `/api/traffic/predictions` | AI predictions |
| GET | `/api/traffic/signals` | Signal status |
| PUT | `/api/traffic/signals/:id` | Update signal |
| GET | `/api/traffic/heatmap` | Traffic heatmap |

### Emergency Response
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/emergency/active` | Active emergencies |
| POST | `/api/emergency/create` | Create emergency |
| PUT | `/api/emergency/:id/status` | Update status |
| GET | `/api/emergency/ambulances` | Ambulance locations |
| GET | `/api/emergency/hospitals` | Hospital availability |

---

## 🐳 Docker Deployment

```bash
# Build and start all services
docker-compose up -d --build

# View logs
docker-compose logs -f

# Scale backend
docker-compose up -d --scale backend=3

# Stop all services
docker-compose down
```

---

## ☸️ Kubernetes Deployment

```bash
# Create namespace
kubectl apply -f infrastructure/kubernetes/config.yaml

# Deploy services
kubectl apply -f infrastructure/kubernetes/backend-deployment.yaml
kubectl apply -f infrastructure/kubernetes/frontend-deployment.yaml

# Configure ingress
kubectl apply -f infrastructure/kubernetes/ingress.yaml

# Enable autoscaling
kubectl apply -f infrastructure/kubernetes/hpa.yaml

# Check status
kubectl get pods -n metrosphere
```

---

## 🧪 Testing

```bash
# Backend tests
npm test

# Frontend tests
cd frontend && npm test

# AI service tests
cd ai-services && pytest

# Integration tests
npm run test:integration
```

---

## 📈 Performance

- **API Response Time**: < 100ms (p95)
- **WebSocket Latency**: < 50ms
- **AI Inference**: < 200ms (GPU) / < 1s (CPU)
- **Database Queries**: < 50ms (indexed)
- **Concurrent Users**: 10,000+ (tested)

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Ultralytics for YOLOv8
- OpenStreetMap contributors
- TensorFlow and PyTorch communities
- MongoDB Atlas team
- All open-source contributors

---

## 📞 Support

- **Documentation**: [docs.metrosphere.ai](https://docs.metrosphere.ai)
- **Issues**: [GitHub Issues](https://github.com/metrosphere-ai/metrosphere/issues)
- **Email**: support@metrosphere.ai
- **Discord**: [Join our community](https://discord.gg/metrosphere)

---

<p align="center">
  <strong>Built with ❤️ for smarter cities</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Made%20with-React-61DAFB.svg" />
  <img src="https://img.shields.io/badge/Powered%20by-AI-FF6F00.svg" />
  <img src="https://img.shields.io/badge/Deployed%20on-Kubernetes-326CE5.svg" />
</p>
