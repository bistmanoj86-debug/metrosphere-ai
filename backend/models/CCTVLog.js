const mongoose = require('mongoose')

const cctvLogSchema = new mongoose.Schema({
  cameraId: {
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
  detections: [{
    type: { type: String, enum: ['vehicle', 'person', 'crowd', 'accident', 'violation', 'fire', 'suspicious'] },
    confidence: Number,
    boundingBox: {
      x: Number,
      y: Number,
      width: Number,
      height: Number,
    },
    classification: String,
    licensePlate: String,
    faceId: String,
    trackId: String,
  }],
  analytics: {
    vehicleCount: Number,
    personCount: Number,
    crowdDensity: Number,
    averageSpeed: Number,
    flowDirection: String,
    anomalies: [String],
  },
  alertTriggered: {
    type: Boolean,
    default: false,
  },
  alertType: [{
    type: String,
    enum: ['high_crowd', 'accident_detected', 'violation', 'suspicious_activity', 'fire', 'unauthorized_access'],
  }],
  videoUrl: String,
  thumbnailUrl: String,
  retentionDays: {
    type: Number,
    default: 30,
  },
}, {
  timestamps: true,
})

cctvLogSchema.index({ cameraId: 1, timestamp: -1 })
cctvLogSchema.index({ 'location.lat': 1, 'location.lng': 1 })

module.exports = mongoose.model('CCTVLog', cctvLogSchema)
