const mongoose = require('mongoose')

const energyLogSchema = new mongoose.Schema({
  lightId: {
    type: String,
    required: true,
  },
  timestamp: {
    type: Date,
    required: true,
    default: Date.now,
  },
  energyConsumedWh: {
    type: Number,
    required: true,
  },
  eventType: {
    type: String,
    enum: ['activation', 'deactivation', 'motion-trigger', 'dimmed', 'fault', 'maintenance'],
    default: 'activation',
  },
  brightness: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
})

energyLogSchema.index({ lightId: 1 })
energyLogSchema.index({ timestamp: -1 })

module.exports = mongoose.model('EnergyLog', energyLogSchema)
