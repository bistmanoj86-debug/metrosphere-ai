const mongoose = require('mongoose')

const faultReportSchema = new mongoose.Schema({
  reportId: {
    type: String,
    required: true,
    unique: true,
  },
  lightId: {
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
    default: 'medium',
  },
  status: {
    type: String,
    enum: ['open', 'investigating', 'resolved'],
    default: 'open',
  },
  detectedAt: {
    type: Date,
    default: Date.now,
  },
  description: {
    type: String,
    default: '',
  },
  assignedTeam: {
    type: String,
    default: 'Field Operations',
  },
}, {
  timestamps: true,
})

faultReportSchema.index({ lightId: 1 })

module.exports = mongoose.model('FaultReport', faultReportSchema)
