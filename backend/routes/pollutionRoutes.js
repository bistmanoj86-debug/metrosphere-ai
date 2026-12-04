const express = require('express')
const router = express.Router()
const { protect } = require('../middleware/auth')
const PollutionData = require('../models/PollutionData')

router.get('/aqi', protect, async (req, res) => {
  try {
    const { zone } = req.query
    const filter = zone ? { zoneId: zone } : {}

    const latestData = await PollutionData.findOne(filter).sort({ timestamp: -1 })

    res.json({
      success: true,
      data: latestData,
      timestamp: new Date(),
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching AQI data' })
  }
})

router.get('/history', protect, async (req, res) => {
  try {
    const { zone, days = 7 } = req.query
    const filter = {
      timestamp: { $gte: new Date(Date.now() - days * 24 * 60 * 60 * 1000) },
    }
    if (zone) filter.zoneId = zone

    const data = await PollutionData.find(filter).sort({ timestamp: 1 })
    res.json({ success: true, data })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching pollution history' })
  }
})

router.get('/predictions', protect, async (req, res) => {
  try {
    const { days = 7 } = req.query
    const predictions = []

    for (let i = 0; i < parseInt(days); i++) {
      predictions.push({
        date: new Date(Date.now() + i * 24 * 60 * 60 * 1000),
        predictedAQI: Math.floor(Math.random() * 200) + 50,
        predictedPM25: Math.floor(Math.random() * 100) + 20,
        trend: Math.random() > 0.5 ? 'improving' : 'worsening',
        confidence: 0.8 + Math.random() * 0.15,
      })
    }

    res.json({ success: true, predictions })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error generating predictions' })
  }
})

router.get('/heatmap', protect, async (req, res) => {
  try {
    const heatmapData = await PollutionData.aggregate([
      { $match: { timestamp: { $gte: new Date(Date.now() - 60 * 60 * 1000) } } },
      {
        $project: {
          lat: '$location.lat',
          lng: '$location.lng',
          intensity: '$measurements.aqi',
        },
      },
    ])

    const simulatedPoints = Array.from({ length: 30 }, () => ({
      lat: 12.97 + Math.random() * 0.06,
      lng: 77.59 + Math.random() * 0.06,
      intensity: Math.floor(Math.random() * 300),
    }))

    res.json({ success: true, data: [...heatmapData, ...simulatedPoints] })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error generating heatmap' })
  }
})

router.get('/sensors', protect, async (req, res) => {
  try {
    const sensors = await PollutionData.distinct('sensorId')
    res.json({ success: true, count: sensors.length, data: sensors })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching sensors' })
  }
})

module.exports = router
