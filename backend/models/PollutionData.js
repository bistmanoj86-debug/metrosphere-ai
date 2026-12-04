const mongoose = require('mongoose')

const pollutionDataSchema = new mongoose.Schema({
  sensorId: {
    type: String,
    required: true,
  },
  zoneId: {
    type: String,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
  location: {
    lat: Number,
    lng: Number,
    address: String,
  },
  measurements: {
    aqi: { type: Number, default: 0 },
    pm25: { type: Number, default: 0 },
    pm10: { type: Number, default: 0 },
    o3: { type: Number, default: 0 },
    no2: { type: Number, default: 0 },
    so2: { type: Number, default: 0 },
    co: { type: Number, default: 0 },
    co2: { type: Number, default: 0 },
    temperature: { type: Number, default: 0 },
    humidity: { type: Number, default: 0 },
    windSpeed: { type: Number, default: 0 },
    windDirection: { type: Number, default: 0 },
    noise: { type: Number, default: 0 },
  },
  alertLevel: {
    type: String,
    enum: ['good', 'moderate', 'unhealthy_sensitive', 'unhealthy', 'very_unhealthy', 'hazardous'],
    default: 'good',
  },
  weatherCorrelation: {
    condition: String,
    impact: String,
    confidence: Number,
  },
  aiPredictions: {
    predictedAQI: Number,
    predictedPM25: Number,
    trend: { type: String, enum: ['improving', 'stable', 'worsening'] },
    forecastTime: Date,
    confidence: Number,
  },
  healthRecommendations: [String],
}, {
  timestamps: true,
})

pollutionDataSchema.index({ zoneId: 1, timestamp: -1 })
pollutionDataSchema.index({ 'location.lat': 1, 'location.lng': 1 })

module.exports = mongoose.model('PollutionData', pollutionDataSchema)
