const express = require('express')
const router = express.Router()
const { protect, authorize } = require('../middleware/auth')
const User = require('../models/User')
const CityZone = require('../models/CityZone')

router.get('/users', protect, authorize('admin', 'superadmin'), async (req, res) => {
  try {
    const { role, status } = req.query
    const filter = {}
    if (role) filter.role = role
    if (status) filter.isActive = status === 'active'

    const users = await User.find(filter).select('-password -refreshTokens -twoFactorSecret')
    res.json({ success: true, count: users.length, data: users })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching users' })
  }
})

router.post('/users', protect, authorize('superadmin'), async (req, res) => {
  try {
    const user = await User.create(req.body)
    res.status(201).json({ success: true, data: user })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error creating user' })
  }
})

router.put('/users/:id', protect, authorize('admin', 'superadmin'), async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json({ success: true, data: user })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error updating user' })
  }
})

router.delete('/users/:id', protect, authorize('superadmin'), async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id)
    res.json({ success: true, message: 'User deleted' })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error deleting user' })
  }
})

router.get('/zones', protect, async (req, res) => {
  try {
    const zones = await CityZone.find()
    res.json({ success: true, data: zones })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching zones' })
  }
})

router.post('/zones', protect, authorize('admin', 'superadmin'), async (req, res) => {
  try {
    const zone = await CityZone.create(req.body)
    res.status(201).json({ success: true, data: zone })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error creating zone' })
  }
})

router.get('/stats', protect, authorize('admin', 'superadmin'), async (req, res) => {
  try {
    const stats = {
      totalUsers: await User.countDocuments(),
      activeUsers: await User.countDocuments({ isActive: true }),
      totalZones: await CityZone.countDocuments(),
      systemUptime: 99.8,
      apiRequests: 154200,
      dataProcessed: '2.4 TB',
    }
    res.json({ success: true, data: stats })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching stats' })
  }
})

router.get('/logs', protect, authorize('admin', 'superadmin'), async (req, res) => {
  try {
    const logs = [
      { id: 'L001', type: 'auth', action: 'User Login', user: 'admin@metrosphere.ai', timestamp: new Date(), ip: '192.168.1.1' },
      { id: 'L002', type: 'traffic', action: 'Signal Updated', user: 'traffic@metrosphere.ai', timestamp: new Date(), ip: '192.168.1.2' },
      { id: 'L003', type: 'emergency', action: 'Alert Created', user: 'emergency@metrosphere.ai', timestamp: new Date(), ip: '192.168.1.3' },
    ]
    res.json({ success: true, data: logs })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching logs' })
  }
})

module.exports = router
