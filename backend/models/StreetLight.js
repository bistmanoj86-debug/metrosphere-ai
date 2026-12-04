const mongoose = require('mongoose')

const streetLightSchema = new mongoose.Schema({
  lightId: {
    type: String,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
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
  status: {
    type: String,
    enum: ['on', 'off', 'dimmed', 'fault'],
    default: 'off',
  },
  mode: {
    type: String,
    enum: ['auto', 'manual'],
    default: 'auto',
  },
  brightness: {
    type: Number,
    min: 0,
    max: 100,
    default: 80,
  },
  energyUsageRate: {
    type: Number,
    default: 15,
  },
  motionSensorActive: {
    type: Boolean,
    default: true,
  },
  lastMotionAt: {
    type: Date,
    default: null,
  },
  lastUpdated: {
    type: Date,
    default: Date.now,
  },
}, {
  timestamps: true,
})

streetLightSchema.index({ zone: 1 })

module.exports = mongoose.model('StreetLight', streetLightSchema)
