const express = require('express')
const router = express.Router()
const { protect, authorize } = require('../middleware/auth')
const EmergencyAlert = require('../models/EmergencyAlert')
const logger = require('../utils/logger')

router.get('/active', protect, async (req, res) => {
  try {
    const emergencies = await EmergencyAlert.find({
      status: { $in: ['reported', 'acknowledged', 'dispatched', 'en_route', 'on_scene'] },
    }).sort({ createdAt: -1 })

    res.json({ success: true, count: emergencies.length, data: emergencies })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching emergencies' })
  }
})

router.get('/history', protect, async (req, res) => {
  try {
    const { startDate, endDate } = req.query
    const filter = {}

    if (startDate && endDate) {
      filter.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      }
    }

    const emergencies = await EmergencyAlert.find(filter)
      .sort({ createdAt: -1 })
      .limit(100)

    res.json({ success: true, count: emergencies.length, data: emergencies })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching emergency history' })
  }
})

router.post('/create', protect, async (req, res) => {
  try {
    const { type, location, severity, description, contact } = req.body

    const alertId = `EMRG-${Date.now()}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`

    const emergency = await EmergencyAlert.create({
      alertId,
      type,
      location,
      severity,
      description,
      reporter: {
        name: req.user.name,
        phone: contact,
        userId: req.user.id,
      },
      status: 'reported',
      timeline: [{
        status: 'reported',
        timestamp: new Date(),
        notes: 'Emergency reported via system',
        updatedBy: req.user.id,
      }],
    })

    // Emit real-time alert
    req.app.get('io').emit('emergency_alert', {
      title: `${severity.toUpperCase()}: ${type} Emergency`,
      message: description,
      location,
      alertId,
    })

    logger.info(`Emergency created: ${alertId}`)
    res.status(201).json({ success: true, data: emergency })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error creating emergency' })
  }
})

router.put('/:id/status', protect, authorize('admin', 'superadmin'), async (req, res) => {
  try {
    const { status } = req.body
    const emergency = await EmergencyAlert.findOneAndUpdate(
      { alertId: req.params.id },
      {
        status,
        $push: {
          timeline: {
            status,
            timestamp: new Date(),
            updatedBy: req.user.id,
          },
        },
      },
      { new: true }
    )

    if (!emergency) {
      return res.status(404).json({ success: false, message: 'Emergency not found' })
    }

    req.app.get('io').emit('emergency_update', emergency)
    res.json({ success: true, data: emergency })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error updating emergency status' })
  }
})

router.get('/ambulances', protect, async (req, res) => {
  try {
    const ambulances = await Vehicle.find({ type: 'ambulance', isEmergencyVehicle: true })
    res.json({ success: true, data: ambulances })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching ambulances' })
  }
})

router.get('/hospitals', protect, async (req, res) => {
  try {
    const hospitals = [
      { id: 'H001', name: 'City General Hospital', beds: 450, available: 120, icu: 45, distance: 2.5 },
      { id: 'H002', name: 'Metro Emergency Center', beds: 200, available: 45, icu: 20, distance: 4.1 },
      { id: 'H003', name: "St. Mary's Hospital", beds: 350, available: 89, icu: 30, distance: 6.2 },   ]
    res.json({ success: true, data: hospitals })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching hospitals' })
  }
})

router.get('/green-corridors', protect, async (req, res) => {
  try {
    const corridors = await EmergencyAlert.find({
      'greenCorridor.isActive': true,
    })
    res.json({ success: true, data: corridors })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching green corridors' })
  }
})

router.post('/green-corridor', protect, authorize('admin', 'superadmin'), async (req, res) => {
  try {
    const { emergencyId, route, priority } = req.body

    const emergency = await EmergencyAlert.findOneAndUpdate(
      { alertId: emergencyId },
      {
        greenCorridor: {
          isActive: true,
          route,
          signalsCleared: [],
          startTime: new Date(),
        },
        priorityLevel: priority,
      },
      { new: true }
    )

    req.app.get('io').emit('green_corridor_activated', emergency)
    res.json({ success: true, data: emergency })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error creating green corridor' })
  }
})

router.get('/analytics', protect, async (req, res) => {
  try {
    const analytics = await EmergencyAlert.aggregate([
      {
        $group: {
          _id: '$type',
          count: { $sum: 1 },
          avgResponseTime: { $avg: { $subtract: ['$updatedAt', '$createdAt'] } },
        },
      },
    ])

    res.json({ success: true, data: analytics })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching analytics' })
  }
})

module.exports = router
