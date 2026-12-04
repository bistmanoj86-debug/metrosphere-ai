const express = require('express')
const router = express.Router()
const { protect } = require('../middleware/auth')
const CCTVLog = require('../models/CCTVLog')

router.get('/cameras', protect, async (req, res) => {
  try {
    const cameras = [
      { id: 'CAM001', name: 'MG Road Junction', location: { lat: 12.9716, lng: 77.5946 }, status: 'online' },
      { id: 'CAM002', name: 'Brigade Road', location: { lat: 12.9750, lng: 77.6000 }, status: 'online' },
      { id: 'CAM003', name: 'Koramangala 80ft Road', location: { lat: 12.9350, lng: 77.6200 }, status: 'online' },
      { id: 'CAM004', name: 'Whitefield Main Road', location: { lat: 12.9700, lng: 77.7500 }, status: 'maintenance' },
      { id: 'CAM005', name: 'Electronic City Phase 1', location: { lat: 12.8450, lng: 77.6700 }, status: 'online' },
    ]
    res.json({ success: true, count: cameras.length, data: cameras })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching cameras' })
  }
})

router.get('/cameras/:id/feed', protect, async (req, res) => {
  try {
    res.json({
      success: true,
      cameraId: req.params.id,
      feedUrl: `ws://localhost:5000/cctv/${req.params.id}`,
      status: 'streaming',
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching camera feed' })
  }
})

router.get('/detections', protect, async (req, res) => {
  try {
    const { cameraId, type } = req.query
    const filter = {}
    if (cameraId) filter.cameraId = cameraId
    if (type) filter['detections.type'] = type

    const detections = await CCTVLog.find(filter)
      .sort({ timestamp: -1 })
      .limit(50)

    res.json({ success: true, count: detections.length, data: detections })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching detections' })
  }
})

router.get('/vehicles', protect, async (req, res) => {
  try {
    const vehicles = await CCTVLog.aggregate([
      { $match: { 'detections.type': 'vehicle' } },
      { $unwind: '$detections' },
      { $match: { 'detections.type': 'vehicle' } },
      {
        $group: {
          _id: '$detections.classification',
          count: { $sum: 1 },
        },
      },
    ])

    res.json({ success: true, data: vehicles })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching vehicle detections' })
  }
})

router.get('/crowd', protect, async (req, res) => {
  try {
    const crowdData = await CCTVLog.aggregate([
      { $match: { timestamp: { $gte: new Date(Date.now() - 60 * 60 * 1000) } } },
      {
        $group: {
          _id: '$cameraId',
          avgDensity: { $avg: '$analytics.crowdDensity' },
          maxDensity: { $max: '$analytics.crowdDensity' },
        },
      },
    ])

    res.json({ success: true, data: crowdData })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching crowd data' })
  }
})

router.get('/violations', protect, async (req, res) => {
  try {
    const violations = [
      { id: 'V001', type: 'red_light', location: 'MG Road', time: new Date(), vehicle: 'KA01AB1234', confidence: 0.94 },
      { id: 'V002', type: 'speeding', location: 'Outer Ring Road', time: new Date(), vehicle: 'KA02CD5678', confidence: 0.89 },
      { id: 'V003', type: 'illegal_parking', location: 'Commercial Street', time: new Date(), vehicle: 'KA03EF9012', confidence: 0.92 },
    ]
    res.json({ success: true, data: violations })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching violations' })
  }
})

router.get('/number-plates', protect, async (req, res) => {
  try {
    const plates = await CCTVLog.aggregate([
      { $match: { 'detections.licensePlate': { $exists: true, $ne: null } } },
      { $unwind: '$detections' },
      { $match: { 'detections.licensePlate': { $exists: true, $ne: null } } },
      {
        $group: {
          _id: '$detections.licensePlate',
          count: { $sum: 1 },
          lastSeen: { $max: '$timestamp' },
        },
      },
      { $limit: 20 },
    ])

    res.json({ success: true, data: plates })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching number plates' })
  }
})

router.get('/security-alerts', protect, async (req, res) => {
  try {
    const alerts = await CCTVLog.find({
      alertTriggered: true,
      timestamp: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
    }).sort({ timestamp: -1 })

    res.json({ success: true, count: alerts.length, data: alerts })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching security alerts' })
  }
})

router.get('/face-recognition', protect, async (req, res) => {
  try {
    const camera = {
      id: 'CAM002',
      name: 'City Center Plaza',
      location: { lat: 12.9750, lng: 77.6000 },
    }

    const recognizedPersons = [
      {
        id: 'F-101',
        name: 'Aditi Rao',
        role: 'Security Officer',
        lastSeen: new Date(Date.now() - 1000 * 60 * 4),
        confidence: 0.99,
        status: 'Known',
      },
      {
        id: 'F-084',
        name: 'Rohan Mehta',
        role: 'City Official',
        lastSeen: new Date(Date.now() - 1000 * 60 * 12),
        confidence: 0.96,
        status: 'Known',
      },
      {
        id: 'F-233',
        name: 'Unknown',
        role: 'Unverified',
        lastSeen: new Date(Date.now() - 1000 * 60 * 2),
        confidence: 0.78,
        status: 'Unknown',
      },
    ]

    const unknownAlerts = [
      {
        id: 'UA-710',
        cameraId: camera.id,
        cameraName: camera.name,
        timestamp: new Date(Date.now() - 1000 * 60 * 3),
        confidence: 0.82,
        description: 'Unauthorized individual detected in restricted corridor',
      },
    ]

    const detectionHistory = [
      {
        id: 'H-9001',
        timestamp: new Date(Date.now() - 1000 * 60 * 5),
        camera: camera.name,
        subject: 'Aditi Rao',
        type: 'Recognized',
        confidence: 0.99,
      },
      {
        id: 'H-9002',
        timestamp: new Date(Date.now() - 1000 * 60 * 12),
        camera: camera.name,
        subject: 'Rohan Mehta',
        type: 'Recognized',
        confidence: 0.96,
      },
      {
        id: 'H-9003',
        timestamp: new Date(Date.now() - 1000 * 60 * 2),
        camera: camera.name,
        subject: 'Unknown',
        type: 'Unknown',
        confidence: 0.78,
      },
    ]

    const liveFeed = {
      cameraId: camera.id,
      cameraName: camera.name,
      streamStatus: 'active',
      fps: 29.8,
      quality: 'HD',
      detectionConfidence: 98.4,
      overlays: [
        { id: 'O-01', label: 'Aditi Rao', x: 12, y: 16, width: 18, height: 25, confidence: 0.99 },
        { id: 'O-02', label: 'Rohan Mehta', x: 52, y: 22, width: 16, height: 24, confidence: 0.96 },
        { id: 'O-03', label: 'Unknown', x: 30, y: 58, width: 20, height: 28, confidence: 0.78 },
      ],
    }

    res.json({
      success: true,
      data: {
        liveFeed,
        recognizedPersons,
        unknownAlerts,
        detectionHistory,
        analytics: {
          activeCameras: 5,
          recognitionAccuracy: 98.4,
          unknownAlertCount: unknownAlerts.length,
          lastUpdated: new Date(),
        },
      },
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching face recognition analytics' })
  }
})

module.exports = router
