const mongoose = require('mongoose')

const waterTankSchema = new mongoose.Schema({
  tankId: {
    type: String,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
  },
  capacityLiters: {
    type: Number,
    required: true,
  },
  currentLevel: {
    type: Number,
    required: true,
    min: 0,
    max: 100,
  },
  status: {
    type: String,
    enum: ['normal', 'warning', 'critical', 'offline'],
    default: 'normal',
  },
  location: {
    zone: String,
    lat: Number,
    lng: Number,
  },
  sensors: [{
    sensorId: String,
    type: String,
    status: String,
  }],
  lastUpdated: {
    type: Date,
    default: Date.now,
  },
}, {
  timestamps: true,
})

waterTankSchema.index({ 'location.zone': 1 })

module.exports = mongoose.model('WaterTank', waterTankSchema)
