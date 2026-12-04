const mongoose = require('mongoose')

const vehicleSchema = new mongoose.Schema({
  vehicleId: {
    type: String,
    required: true,
    unique: true,
  },
  type: {
    type: String,
    enum: ['car', 'bus', 'truck', 'motorcycle', 'bicycle', 'emergency', 'police', 'ambulance', 'fire'],
    required: true,
  },
  licensePlate: {
    type: String,
    required: true,
  },
  owner: {
    name: String,
    contact: String,
    address: String,
  },
  currentLocation: {
    lat: Number,
    lng: Number,
    timestamp: { type: Date, default: Date.now },
  },
  route: [{
    lat: Number,
    lng: Number,
    timestamp: { type: Date, default: Date.now },
  }],
  speed: {
    type: Number,
    default: 0,
  },
  status: {
    type: String,
    enum: ['moving', 'stopped', 'parked', 'idle', 'emergency'],
    default: 'idle',
  },
  violations: [{
    type: { type: String, enum: ['speeding', 'red_light', 'illegal_parking', 'wrong_lane', 'no_helmet'] },
    location: { lat: Number, lng: Number },
    timestamp: { type: Date, default: Date.now },
    evidence: String,
    fine: Number,
    status: { type: String, enum: ['pending', 'paid', 'disputed'], default: 'pending' },
  }],
  isEmergencyVehicle: {
    type: Boolean,
    default: false,
  },
  priorityLevel: {
    type: Number,
    default: 0,
    min: 0,
    max: 10,
  },
}, {
  timestamps: true,
})

vehicleSchema.index({ currentLocation: '2dsphere' })
vehicleSchema.index({ licensePlate: 1 })

module.exports = mongoose.model('Vehicle', vehicleSchema)
