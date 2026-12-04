const express = require('express')
const http = require('http')
const { Server } = require('socket.io')
const cors = require('cors')
const helmet = require('helmet')
const compression = require('compression')
const morgan = require('morgan')
const rateLimit = require('express-rate-limit')
const mongoSanitize = require('express-mongo-sanitize')
const xss = require('xss-clean')
const hpp = require('hpp')
require('dotenv').config()

const connectDB = require('./config/database')
const logger = require('./utils/logger')
const errorHandler = require('./middleware/errorHandler')

// Route imports
const authRoutes = require('./routes/authRoutes')
const trafficRoutes = require('./routes/trafficRoutes')
const emergencyRoutes = require('./routes/emergencyRoutes')
const pollutionRoutes = require('./routes/pollutionRoutes')
const cctvRoutes = require('./routes/cctvRoutes')
const transportRoutes = require('./routes/transportRoutes')
const energyRoutes = require('./routes/energyRoutes')
const waterRoutes = require('./routes/waterRoutes')
const wasteRoutes = require('./routes/wasteRoutes')
const parkingRoutes = require('./routes/parkingRoutes')
const droneRoutes = require('./routes/droneRoutes')
const citizenRoutes = require('./routes/citizenRoutes')
const adminRoutes = require('./routes/adminRoutes')
const aiRoutes = require('./routes/aiRoutes')
const analyticsRoutes = require('./routes/analyticsRoutes')

// Initialize app
const app = express()
const server = http.createServer(app)
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  },
})

app.set('io', io)

// Connect to database
connectDB()

// Security middleware
app.use(helmet())
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}))

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
})
app.use('/api/', limiter)

// Body parsing
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// Data sanitization
app.use(mongoSanitize())
app.use(xss())
app.use(hpp())

// Compression and logging
app.use(compression())
app.use(morgan('combined', { stream: { write: message => logger.info(message.trim()) } }))

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    version: '2.0.0',
  })
})

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/traffic', trafficRoutes)
app.use('/api/emergency', emergencyRoutes)
app.use('/api/pollution', pollutionRoutes)
app.use('/api/cctv', cctvRoutes)
app.use('/api/transport', transportRoutes)
app.use('/api/energy', energyRoutes)
app.use('/api/water', waterRoutes)
app.use('/api/waste', wasteRoutes)
app.use('/api/parking', parkingRoutes)
app.use('/api/drones', droneRoutes)
app.use('/api/citizen', citizenRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/ai', aiRoutes)
app.use('/api/analytics', analyticsRoutes)

// Socket.IO connection handling
require('./sockets/socketHandler')(io)

// Error handling
app.use(errorHandler)

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  })
})

const PORT = process.env.PORT || 5000

server.listen(PORT, () => {
  logger.info(`🚀 MetroSphere AI Server running on port ${PORT}`)
  logger.info(`📡 Environment: ${process.env.NODE_ENV || 'development'}`)
  logger.info(`🔌 Socket.IO ready for real-time connections`)
})

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  logger.error('Unhandled Rejection:', err)
  server.close(() => process.exit(1))
})

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  logger.error('Uncaught Exception:', err)
  process.exit(1)
})

module.exports = { app, io }
