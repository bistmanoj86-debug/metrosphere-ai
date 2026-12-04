const mongoose = require('mongoose')

const motionEventSchema = new mongoose.Schema({
  eventId: {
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
  detectedAt: {
    type: Date,
    default: Date.now,
  },
  motionLevel: {
    type: Number,
    min: 0,
    max: 100,
    default: 75,
  },
  triggered: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
})

motionEventSchema.index({ detectedAt: -1 })

module.exports = mongoose.model('MotionEvent', motionEventSchema)
