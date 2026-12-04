const mongoose = require('mongoose')

const emergencySchema = new mongoose.Schema({
  alertId: {
    type: String,
    required: true,
    unique: true,
  },
  type: {
    type: String,
    enum: ['medical', 'fire', 'police', 'disaster', 'accident', 'sos', 'hazmat', 'terrorism'],
    required: true,
  },
  severity: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    required: true,
  },
  status: {
    type: String,
    enum: ['reported', 'acknowledged', 'dispatched', 'en_route', 'on_scene', 'resolved', 'closed'],
    default: 'reported',
  },
  location: {
    address: String,
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    zone: String,
  },
  reporter: {
    name: String,
    phone: String,
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  description: {
    type: String,
    required: true,
  },
  assignedUnits: [{
    unitType: { type: String, enum: ['ambulance', 'fire_truck', 'police', 'rescue'] },
    unitId: String,
    status: { type: String, enum: ['dispatched', 'en_route', 'on_scene', 'returning'] },
    eta: Number,
    location: { lat: Number, lng: Number },
  }],
  hospital: {
    name: String,
    id: String,
    distance: Number,
    availability: { type: String, enum: ['available', 'full', 'limited'] },
  },
  greenCorridor: {
    isActive: { type: Boolean, default: false },
    route: [{
      lat: Number,
      lng: Number,
    }],
    signalsCleared: [String],
    startTime: Date,
    endTime: Date,
  },
  media: [{
    type: { type: String, enum: ['image', 'video', 'audio'] },
    url: String,
    timestamp: { type: Date, default: Date.now },
  }],
  aiAnalysis: {
    priorityScore: Number,
    resourceRecommendation: [String],
    estimatedResolutionTime: Number,
    riskAssessment: String,
  },
  timeline: [{
    status: String,
    timestamp: { type: Date, default: Date.now },
    notes: String,
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  }],
}, {
  timestamps: true,
})

emergencySchema.index({ location: '2dsphere' })
emergencySchema.index({ status: 1, severity: 1 })
emergencySchema.index({ createdAt: -1 })

module.exports = mongoose.model('EmergencyAlert', emergencySchema)
