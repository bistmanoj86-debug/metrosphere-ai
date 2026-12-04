const mongoose = require('mongoose')

const signalSchema = new mongoose.Schema({
  signalId: {
    type: String,
    required: true,
    unique: true,
  },
  zoneId: {
    type: String,
    required: true,
  },
  location: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    address: String,
  },
  intersection: {
    name: String,
    roads: [String],
  },
  currentPhase: {
    type: String,
    enum: ['red', 'yellow', 'green'],
    default: 'red',
  },
  phases: [{
    phase: { type: String, enum: ['red', 'yellow', 'green'] },
    duration: Number,
    direction: String,
  }],
  timing: {
    cycleLength: Number,
    greenTime: Number,
    yellowTime: Number,
    redTime: Number,
    offset: Number,
  },
  aiOptimized: {
    type: Boolean,
    default: false,
  },
  aiSettings: {
    adaptiveMode: { type: Boolean, default: false },
    congestionThreshold: Number,
    pedestrianPriority: { type: Boolean, default: false },
    emergencyPreemption: { type: Boolean, default: true },
  },
  status: {
    type: String,
    enum: ['operational', 'maintenance', 'fault', 'offline'],
    default: 'operational',
  },
  lastUpdated: {
    type: Date,
    default: Date.now,
  },
  statistics: {
    averageWaitTime: Number,
    throughput: Number,
    efficiency: Number,
  },
}, {
  timestamps: true,
})

signalSchema.index({ zoneId: 1 })
signalSchema.index({ location: '2dsphere' })

module.exports = mongoose.model('Signal', signalSchema)
