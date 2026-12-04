const mongoose = require('mongoose')

const leakageAlertSchema = new mongoose.Schema({
  alertId: {
    type: String,
    required: true,
    unique: true,
  },
  zone: {
    type: String,
    required: true,
  },
  location: {
    lat: Number,
    lng: Number,
    description: String,
  },
  severity: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    required: true,
  },
  status: {
    type: String,
    enum: ['open', 'repairing', 'resolved', 'scheduled'],
    default: 'open',
  },
  detectedAt: {
    type: Date,
    default: Date.now,
  },
  estimatedLossLitersPerHour: {
    type: Number,
    default: 0,
  },
  reportedBy: {
    type: String,
    default: 'sensor-network',
  },
}, {
  timestamps: true,
})

leakageAlertSchema.index({ zone: 1 })

module.exports = mongoose.model('LeakageAlert', leakageAlertSchema)
