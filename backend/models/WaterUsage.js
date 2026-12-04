const mongoose = require('mongoose')

const waterUsageSchema = new mongoose.Schema({
  zone: {
    type: String,
    required: true,
  },
  period: {
    type: String,
    enum: ['daily', 'weekly', 'monthly'],
    default: 'daily',
  },
  totalLiters: {
    type: Number,
    required: true,
  },
  residentialLiters: {
    type: Number,
    required: true,
  },
  commercialLiters: {
    type: Number,
    required: true,
  },
  industrialLiters: {
    type: Number,
    required: true,
  },
  peakHour: {
    type: String,
    default: '18:00',
  },
  trendPercentage: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
})

waterUsageSchema.index({ zone: 1, period: 1 })

module.exports = mongoose.model('WaterUsage', waterUsageSchema)
