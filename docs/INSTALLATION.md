# MetroSphere AI - Installation Guide

## System Requirements

### Minimum Requirements
- **OS**: Ubuntu 20.04 LTS / Windows 10 / macOS 12+
- **CPU**: 4 cores, 2.5 GHz
- **RAM**: 8 GB
- **Storage**: 50 GB SSD
- **Network**: 100 Mbps

### Recommended Requirements
- **OS**: Ubuntu 22.04 LTS
- **CPU**: 8+ cores, 3.5 GHz
- **RAM**: 16 GB+
- **Storage**: 100 GB NVMe SSD
- **GPU**: NVIDIA RTX 3060+ (for AI services)
- **Network**: 1 Gbps

## Step-by-Step Installation

### Step 1: Install Dependencies

#### Node.js & npm
```bash
# Using nvm (recommended)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18
nvm use 18

# Verify
node --version  # v18.x.x
npm --version   # 9.x.x
```

#### Python 3.10+
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install python3.10 python3.10-pip python3.10-venv

# macOS
brew install python@3.10

# Verify
python3 --version  # Python 3.10.x
```

#### MongoDB
```bash
# Ubuntu
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
sudo apt update
sudo apt install -y mongodb-org
sudo systemctl start mongod
sudo systemctl enable mongod

# Verify
mongosh --eval "db.adminCommand('ping')"
```

#### Redis
```bash
# Ubuntu
sudo apt install redis-server
sudo systemctl start redis
sudo systemctl enable redis

# Verify
redis-cli ping  # Should return PONG
```

### Step 2: Clone Repository

```bash
git clone https://github.com/metrosphere-ai/metrosphere.git
cd metrosphere
```

### Step 3: Environment Configuration

```bash
# Copy environment template
cp .env.example .env

# Generate secure keys
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"  # JWT_SECRET
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"  # JWT_REFRESH_SECRET

# Edit .env file
nano .env
```

**Required Environment Variables:**
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb://localhost:27017/metrosphere
JWT_SECRET=your-generated-secret
JWT_REFRESH_SECRET=your-generated-refresh-secret
REDIS_URL=redis://localhost:6379
```

### Step 4: Backend Setup

```bash
# Install dependencies
npm install

# Create logs directory
mkdir -p logs

# Seed database (optional)
npm run seed

# Start development server
npm run dev

# Or start production server
npm start
```

### Step 5: Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Step 6: AI Services Setup

```bash
cd ai-services

# Create virtual environment
python3 -m venv venv
source venv/bin/activate  # Linux/Mac
# or
venv\Scripts\activate  # Windows

# Install dependencies
pip install -r requirements.txt

# Download YOLOv8 model
python -c "from ultralytics import YOLO; YOLO('yolov8n.pt')"

# Start FastAPI server
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

### Step 7: Verify Installation

```bash
# Check all services
curl http://localhost:5000/health
curl http://localhost:3000
curl http://localhost:8000/docs

# All should return successful responses
```

## Docker Deployment

### Quick Start with Docker Compose

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Scale services
docker-compose up -d --scale backend=3

# Stop services
docker-compose down
```

### Production Deployment

```bash
# Build images
docker-compose -f docker-compose.yml -f docker-compose.prod.yml build

# Deploy
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

## Kubernetes Deployment

### Prerequisites
- Kubernetes cluster (v1.25+)
- kubectl configured
- Helm 3.x

### Deployment Steps

```bash
# Create namespace
kubectl create namespace metrosphere

# Apply configurations
kubectl apply -f infrastructure/kubernetes/config.yaml
kubectl apply -f infrastructure/kubernetes/backend-deployment.yaml
kubectl apply -f infrastructure/kubernetes/frontend-deployment.yaml
kubectl apply -f infrastructure/kubernetes/ingress.yaml
kubectl apply -f infrastructure/kubernetes/hpa.yaml

# Verify deployment
kubectl get pods -n metrosphere
kubectl get svc -n metrosphere
kubectl get ingress -n metrosphere
```

## Troubleshooting

### Common Issues

#### MongoDB Connection Failed
```bash
# Check MongoDB status
sudo systemctl status mongod

# Restart MongoDB
sudo systemctl restart mongod

# Check logs
sudo tail -f /var/log/mongodb/mongod.log
```

#### Redis Connection Failed
```bash
# Check Redis status
sudo systemctl status redis

# Restart Redis
sudo systemctl restart redis

# Test connection
redis-cli ping
```

#### Port Already in Use
```bash
# Find process using port
sudo lsof -i :5000

# Kill process
sudo kill -9 <PID>
```

#### AI Service GPU Not Found
```bash
# Check CUDA installation
nvidia-smi

# Install CUDA toolkit
sudo apt install nvidia-cuda-toolkit

# Verify PyTorch GPU
python -c "import torch; print(torch.cuda.is_available())"
```

## SSL/TLS Configuration

### Using Let's Encrypt

```bash
# Install certbot
sudo apt install certbot

# Obtain certificate
sudo certbot certonly --standalone -d metrosphere.ai -d api.metrosphere.ai

# Configure nginx
sudo cp infrastructure/nginx/nginx-ssl.conf /etc/nginx/sites-available/metrosphere
sudo ln -s /etc/nginx/sites-available/metrosphere /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## Backup & Recovery

### Database Backup

```bash
# MongoDB backup
mongodump --uri="mongodb://localhost:27017/metrosphere" --out=/backup/$(date +%Y%m%d)

# Automated backup script
0 2 * * * /usr/bin/mongodump --uri="mongodb://localhost:27017/metrosphere" --out=/backup/$(date +\%Y\%m\%d)
```

### Restore from Backup

```bash
# MongoDB restore
mongorestore --uri="mongodb://localhost:27017/metrosphere" /backup/20240101/metrosphere
```

## Monitoring & Logging

### Setup Prometheus & Grafana

```bash
# Deploy monitoring stack
kubectl apply -f infrastructure/kubernetes/monitoring/

# Access Grafana
kubectl port-forward svc/grafana 3000:3000 -n monitoring
```

### Log Aggregation

```bash
# View application logs
kubectl logs -f deployment/metrosphere-backend -n metrosphere

# View all logs
docker-compose logs -f
```

## Security Hardening

### Firewall Configuration

```bash
# UFW (Ubuntu)
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw allow 5000/tcp
sudo ufw enable
```

### Fail2Ban Setup

```bash
sudo apt install fail2ban
sudo cp /etc/fail2ban/jail.conf /etc/fail2ban/jail.local
sudo systemctl enable fail2ban
sudo systemctl start fail2ban
```

## Support

For additional help:
- 📧 Email: support@metrosphere.ai
- 💬 Discord: https://discord.gg/metrosphere
- 🐛 Issues: https://github.com/metrosphere-ai/metrosphere/issues
