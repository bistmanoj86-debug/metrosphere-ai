const mongoose = require('mongoose')

const supplyStatusSchema = new mongoose.Schema({
  zone: {
    type: String,
    required: true,
    unique: true,
  },
  flowState: {
    type: String,
    enum: ['normal', 'restricted', 'offline', 'maintenance'],
    default: 'normal',
  },
  pressureBar: {
    type: Number,
    required: true,
  },
  lastChecked: {
    type: Date,
    default: Date.now,
  },
  valveOpen: {
    type: Boolean,
    default: true,
  },
  active: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
})

module.exports = mongoose.model('SupplyStatus', supplyStatusSchema)
