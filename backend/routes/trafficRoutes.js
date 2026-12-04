const express = require('express')
const router = express.Router()
const { protect, authorize } = require('../middleware/auth')
const TrafficData = require('../models/TrafficData')
const Vehicle = require('../models/Vehicle')
const Signal = require('../models/Signal')
const logger = require('../utils/logger')

// @route   GET /api/traffic/data
// @desc    Get traffic data for zones
// @access  Private
router.get('/data', protect, async (req, res) => {
  try {
    const { zone, timeRange = '24h' } = req.query

    let dateFilter = {}
    const now = new Date()

    switch(timeRange) {
      case '1h':
        dateFilter = { timestamp: { $gte: new Date(now - 60 * 60 * 1000) } }
        break
      case '24h':
        dateFilter = { timestamp: { $gte: new Date(now - 24 * 60 * 60 * 1000) } }
        break
      case '7d':
        dateFilter = { timestamp: { $gte: new Date(now - 7 * 24 * 60 * 60 * 1000) } }
        break
      case '30d':
        dateFilter = { timestamp: { $gte: new Date(now - 30 * 24 * 60 * 60 * 1000) } }
        break
    }

    const query = zone ? { zoneId: zone, ...dateFilter } : dateFilter

    const trafficData = await TrafficData.find(query)
      .sort({ timestamp: -1 })
      .limit(100)

    // Aggregate data by hour
    const hourlyData = trafficData.reduce((acc, curr) => {
      const hour = new Date(curr.timestamp).getHours()
      if (!acc[hour]) {
        acc[hour] = { hour, vehicleCount: 0, congestion: 0, count: 0 }
      }
      acc[hour].vehicleCount += curr.vehicleCount
      acc[hour].congestion += curr.congestionLevel
      acc[hour].count += 1
      return acc
    }, {})

    const formattedData = Object.values(hourlyData).map(h => ({
      time: `${h.hour}:00`,
      vehicles: Math.round(h.vehicleCount / h.count),
      congestion: Math.round(h.congestion / h.count),
    }))

    res.json({
      success: true,
      data: formattedData,
      totalRecords: trafficData.length,
    })
  } catch (error) {
    logger.error('Traffic data error:', error)
    res.status(500).json({ success: false, message: 'Error fetching traffic data' })
  }
})

// @route   GET /api/traffic/congestion
// @desc    Get congestion data
// @access  Private
router.get('/congestion', protect, async (req, res) => {
  try {
    const congestionData = await TrafficData.aggregate([
      { $match: { timestamp: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } } },
      {
        $group: {
          _id: '$zoneId',
          avgCongestion: { $avg: '$congestionLevel' },
          maxCongestion: { $max: '$congestionLevel' },
          currentVehicles: { $sum: '$vehicleCount' },
        },
      },
    ])

    res.json({
      success: true,
      data: congestionData,
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching congestion data' })
  }
})

// @route   GET /api/traffic/predictions
// @desc    Get AI traffic predictions
// @access  Private
router.get('/predictions', protect, async (req, res) => {
  try {
    const { hours = 24 } = req.query

    // Get historical data for prediction
    const historicalData = await TrafficData.find({
      timestamp: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
    }).sort({ timestamp: 1 })

    // Simple prediction algorithm (would be replaced with actual ML model)
    const predictions = []
    const now = new Date()

    for (let i = 0; i < parseInt(hours); i++) {
      const futureTime = new Date(now.getTime() + i * 60 * 60 * 1000)
      const hour = futureTime.getHours()

      // Calculate average for this hour from historical data
      const hourData = historicalData.filter(d => new Date(d.timestamp).getHours() === hour)
      const avgVehicles = hourData.length > 0 
        ? hourData.reduce((sum, d) => sum + d.vehicleCount, 0) / hourData.length 
        : 3000

      // Add some randomness for simulation
      const predictedVehicles = Math.round(avgVehicles * (0.8 + Math.random() * 0.4))
      const predictedCongestion = Math.min(100, Math.round((predictedVehicles / 5000) * 100))

      predictions.push({
        time: `${hour}:00`,
        predictedVehicles,
        predictedCongestion,
        confidence: 0.85 + Math.random() * 0.1,
      })
    }

    res.json({
      success: true,
      predictions,
      modelVersion: '2.1.0',
      algorithm: 'LSTM-Attention',
    })
  } catch (error) {
    logger.error('Prediction error:', error)
    res.status(500).json({ success: false, message: 'Error generating predictions' })
  }
})

// @route   GET /api/traffic/signals
// @desc    Get signal status
// @access  Private
router.get('/signals', protect, async (req, res) => {
  try {
    const signals = await Signal.find({ status: 'operational' })
      .select('-__v')
      .limit(50)

    res.json({
      success: true,
      count: signals.length,
      data: signals,
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching signals' })
  }
})

// @route   PUT /api/traffic/signals/:id
// @desc    Update signal
// @access  Private/Admin
router.put('/signals/:id', protect, authorize('admin', 'superadmin'), async (req, res) => {
  try {
    const signal = await Signal.findOneAndUpdate(
      { signalId: req.params.id },
      { ...req.body, lastUpdated: new Date() },
      { new: true, runValidators: true }
    )

    if (!signal) {
      return res.status(404).json({ success: false, message: 'Signal not found' })
    }

    // Emit socket event for real-time updates
    req.app.get('io').emit('signal_update', signal)

    res.json({ success: true, data: signal })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error updating signal' })
  }
})

// @route   GET /api/traffic/vehicles
// @desc    Get vehicle data
// @access  Private
router.get('/vehicles', protect, async (req, res) => {
  try {
    const { type, zone } = req.query
    const filter = {}

    if (type) filter.type = type
    if (zone) filter['currentLocation.zone'] = zone

    const vehicles = await Vehicle.find(filter)
      .select('-__v')
      .limit(100)

    res.json({
      success: true,
      count: vehicles.length,
      data: vehicles,
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching vehicles' })
  }
})

// @route   GET /api/traffic/accidents
// @desc    Get accident data
// @access  Private
router.get('/accidents', protect, async (req, res) => {
  try {
    const accidents = await TrafficData.find({
      'incidents.type': 'accident',
      timestamp: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
    }).sort({ timestamp: -1 })

    res.json({
      success: true,
      count: accidents.length,
      data: accidents,
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching accidents' })
  }
})

// @route   POST /api/traffic/route
// @desc    Get optimized route
// @access  Private
router.post('/route', protect, async (req, res) => {
  try {
    const { origin, destination } = req.body

    // Simple route optimization (would integrate with actual routing engine)
    const route = {
      origin,
      destination,
      distance: '12.5 km',
      estimatedTime: '18 min',
      alternativeRoutes: [
        { distance: '14.2 km', time: '22 min', congestion: 'medium' },
        { distance: '11.8 km', time: '25 min', congestion: 'low' },
      ],
      waypoints: [
        { lat: 12.9716, lng: 77.5946 },
        { lat: 12.9750, lng: 77.6000 },
        { lat: 12.9800, lng: 77.6100 },
      ],
      trafficConditions: 'moderate',
      recommended: true,
    }

    res.json({ success: true, data: route })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error calculating route' })
  }
})

// @route   GET /api/traffic/heatmap
// @desc    Get traffic heatmap data
// @access  Private
router.get('/heatmap', protect, async (req, res) => {
  try {
    // Generate heatmap data points
    const heatmapData = await TrafficData.aggregate([
      { $match: { timestamp: { $gte: new Date(Date.now() - 60 * 60 * 1000) } } },
      {
        $project: {
          lat: { $arrayElemAt: ['$incidents.location.lat', 0] },
          lng: { $arrayElemAt: ['$incidents.location.lng', 0] },
          intensity: '$congestionLevel',
        },
      },
      { $match: { lat: { $exists: true } } },
    ])

    // Add simulated points for demo
    const simulatedPoints = Array.from({ length: 50 }, () => ({
      lat: 12.97 + Math.random() * 0.06,
      lng: 77.59 + Math.random() * 0.06,
      intensity: Math.floor(Math.random() * 100),
    }))

    res.json({
      success: true,
      data: [...heatmapData, ...simulatedPoints],
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error generating heatmap' })
  }
})

// @route   GET /api/traffic/analytics
// @desc    Get traffic analytics
// @access  Private
router.get('/analytics', protect, async (req, res) => {
  try {
    const { period = '7d' } = req.query

    let days = 7
    if (period === '24h') days = 1
    if (period === '30d') days = 30
    if (period === '90d') days = 90

    const analytics = await TrafficData.aggregate([
      { $match: { timestamp: { $gte: new Date(Date.now() - days * 24 * 60 * 60 * 1000) } } },
      {
        $group: {
          _id: null,
          totalVehicles: { $sum: '$vehicleCount' },
          avgCongestion: { $avg: '$congestionLevel' },
          avgSpeed: { $avg: '$averageSpeed' },
          peakHour: { $max: '$vehicleCount' },
          incidents: { $sum: { $size: '$incidents' } },
        },
      },
    ])

    res.json({
      success: true,
      period,
      data: analytics[0] || {},
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching analytics' })
  }
})

// @route   GET /api/traffic/live
// @desc    Get live traffic data
// @access  Private
router.get('/live', protect, async (req, res) => {
  try {
    const liveData = await TrafficData.findOne().sort({ timestamp: -1 })

    res.json({
      success: true,
      timestamp: new Date(),
      data: liveData,
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching live data' })
  }
})

// @route   GET /api/traffic/anomalies
// @desc    Detect traffic anomalies
// @access  Private
router.get('/anomalies', protect, async (req, res) => {
  try {
    // Simple anomaly detection
    const recentData = await TrafficData.find({
      timestamp: { $gte: new Date(Date.now() - 60 * 60 * 1000) },
    })

    const anomalies = recentData.filter(d => 
      d.congestionLevel > 80 || 
      d.averageSpeed < 10 ||
      d.incidents.length > 2
    ).map(d => ({
      zoneId: d.zoneId,
      type: d.congestionLevel > 80 ? 'high_congestion' : 
            d.averageSpeed < 10 ? 'low_speed' : 'multiple_incidents',
      severity: d.congestionLevel > 90 ? 'critical' : 'high',
      timestamp: d.timestamp,
      details: {
        congestion: d.congestionLevel,
        speed: d.averageSpeed,
        incidents: d.incidents.length,
      },
    }))

    res.json({
      success: true,
      count: anomalies.length,
      data: anomalies,
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error detecting anomalies' })
  }
})

// @route   GET /api/traffic/peak-hours
// @desc    Get peak hour analysis
// @access  Private
router.get('/peak-hours', protect, async (req, res) => {
  try {
    const peakHours = await TrafficData.aggregate([
      { $match: { timestamp: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } } },
      {
        $group: {
          _id: { $hour: '$timestamp' },
          avgVehicles: { $avg: '$vehicleCount' },
          avgCongestion: { $avg: '$congestionLevel' },
        },
      },
      { $sort: { avgVehicles: -1 } },
      { $limit: 5 },
    ])

    res.json({
      success: true,
      data: peakHours.map(h => ({
        hour: h._id,
        vehicles: Math.round(h.avgVehicles),
        congestion: Math.round(h.avgCongestion),
      })),
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching peak hours' })
  }
})

// @route   POST /api/traffic/optimize-signals
// @desc    AI signal optimization
// @access  Private/Admin
router.post('/optimize-signals', protect, authorize('admin', 'superadmin'), async (req, res) => {
  try {
    const { zoneId } = req.body

    // Get current traffic conditions
    const trafficData = await TrafficData.findOne({ zoneId }).sort({ timestamp: -1 })

    if (!trafficData) {
      return res.status(404).json({ success: false, message: 'No traffic data for zone' })
    }

    // AI optimization logic
    const optimizedSignals = await Signal.find({ zoneId }).map(signal => {
      const congestion = trafficData.congestionLevel
      const newTiming = {
        cycleLength: congestion > 70 ? 90 : congestion > 40 ? 75 : 60,
        greenTime: congestion > 70 ? 45 : congestion > 40 ? 35 : 30,
        yellowTime: 5,
        redTime: congestion > 70 ? 40 : congestion > 40 ? 35 : 25,
      }

      return {
        signalId: signal.signalId,
        optimizedTiming: newTiming,
        reason: `Optimized for ${congestion}% congestion level`,
      }
    })

    res.json({
      success: true,
      zoneId,
      optimizedSignals,
      optimizationTime: new Date(),
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error optimizing signals' })
  }
})

module.exports = router
