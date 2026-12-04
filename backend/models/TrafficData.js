const mongoose = require('mongoose')

const trafficDataSchema = new mongoose.Schema({
  zoneId: {
    type: String,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
  vehicleCount: {
    type: Number,
    default: 0,
  },
  vehicleTypes: {
    car: { type: Number, default: 0 },
    bus: { type: Number, default: 0 },
    truck: { type: Number, default: 0 },
    motorcycle: { type: Number, default: 0 },
    bicycle: { type: Number, default: 0 },
  },
  congestionLevel: {
    type: Number,
    min: 0,
    max: 100,
    default: 0,
  },
  averageSpeed: {
    type: Number,
    default: 0,
  },
  flowRate: {
    type: Number,
    default: 0,
  },
  density: {
    type: Number,
    default: 0,
  },
  incidents: [{
    type: { type: String, enum: ['accident', 'breakdown', 'construction', 'event'] },
    severity: { type: String, enum: ['low', 'medium', 'high', 'critical'] },
    location: {
      lat: Number,
      lng: Number,
    },
    description: String,
    timestamp: { type: Date, default: Date.now },
  }],
  weatherConditions: {
    temperature: Number,
    humidity: Number,
    visibility: Number,
    precipitation: Number,
    windSpeed: Number,
  },
  signalStatus: [{
    signalId: String,
    currentPhase: { type: String, enum: ['red', 'yellow', 'green'] },
    timeRemaining: Number,
    queueLength: Number,
  }],
  aiPredictions: {
    predictedCongestion: Number,
    predictedFlow: Number,
    confidence: Number,
    forecastTime: Date,
  },
}, {
  timestamps: true,
})

trafficDataSchema.index({ zoneId: 1, timestamp: -1 })

module.exports = mongoose.model('TrafficData', trafficDataSchema)
