const mongoose = require('mongoose')

const cityZoneSchema = new mongoose.Schema({
  zoneId: {
    type: String,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ['residential', 'commercial', 'industrial', 'mixed', 'special'],
    default: 'mixed',
  },
  boundaries: {
    type: [[Number]], // Array of [lat, lng] coordinates
    required: true,
  },
  center: {
    lat: Number,
    lng: Number,
  },
  population: {
    type: Number,
    default: 0,
  },
  infrastructure: {
    roads: [{ name: String, type: String, length: Number }],
    signals: [{ signalId: String, location: { lat: Number, lng: Number } }],
    cameras: [{ cameraId: String, location: { lat: Number, lng: Number } }],
    sensors: [{ sensorId: String, type: String, location: { lat: Number, lng: Number } }],
  },
  restrictions: [{
    type: { type: String, enum: ['speed_limit', 'no_entry', 'parking_restriction', 'emergency_only'] },
    value: String,
    activeHours: String,
  }],
  riskLevel: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'low',
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
})

cityZoneSchema.index({ center: '2dsphere' })

module.exports = mongoose.model('CityZone', cityZoneSchema)
