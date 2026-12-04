const express = require('express')
const router = express.Router()
const { protect } = require('../middleware/auth')
const WaterTank = require('../models/WaterTank')
const LeakageAlert = require('../models/LeakageAlert')
const WaterUsage = require('../models/WaterUsage')
const SupplyStatus = require('../models/SupplyStatus')
const {
  buildWaterTanks,
  buildLeakageAlerts,
  buildWaterUsage,
  buildSupplyStatuses,
  buildAnalytics,
} = require('../utils/waterDataGenerator')

const ensureDummyData = async () => {
  const [tanksCount, alertsCount, usageCount, supplyCount] = await Promise.all([
    WaterTank.countDocuments(),
    LeakageAlert.countDocuments(),
    WaterUsage.countDocuments(),
    SupplyStatus.countDocuments(),
  ])

  if (tanksCount === 0) {
    await WaterTank.insertMany(buildWaterTanks())
  }

  if (alertsCount === 0) {
    await LeakageAlert.insertMany(buildLeakageAlerts())
  }

  if (usageCount === 0) {
    await WaterUsage.insertMany(buildWaterUsage())
  }

  if (supplyCount === 0) {
    await SupplyStatus.insertMany(buildSupplyStatuses())
  }
}

router.get('/overview', protect, async (req, res) => {
  try {
    await ensureDummyData()
    const [tanks, alerts, usage, supply] = await Promise.all([
      WaterTank.find().lean(),
      LeakageAlert.find().lean(),
      WaterUsage.find({ period: 'weekly' }).lean(),
      SupplyStatus.find().lean(),
    ])

    const averageLevel = tanks.length ? Math.round(tanks.reduce((sum, item) => sum + item.currentLevel, 0) / tanks.length) : 0
    const openAlerts = alerts.filter((item) => item.status !== 'resolved').length

    res.json({
      success: true,
      data: {
        totalTanks: tanks.length,
        averageTankLevel: averageLevel,
        activeAlerts: openAlerts,
        totalZones: supply.length,
        latestUpdate: new Date(),
      },
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching water overview' })
  }
})

router.get('/tanks', protect, async (req, res) => {
  try {
    await ensureDummyData()
    const tanks = await WaterTank.find().sort({ currentLevel: -1 }).lean()
    res.json({ success: true, data: tanks })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching tank data' })
  }
})

router.get('/leaks', protect, async (req, res) => {
  try {
    await ensureDummyData()
    const leaks = await LeakageAlert.find().sort({ detectedAt: -1 }).lean()
    res.json({ success: true, data: leaks })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching leakage alerts' })
  }
})

router.get('/usage', protect, async (req, res) => {
  try {
    await ensureDummyData()
    const period = req.query.period || 'weekly'
    const usage = await WaterUsage.find({ period }).lean()
    res.json({ success: true, data: usage })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching water usage' })
  }
})

router.get('/supply-status', protect, async (req, res) => {
  try {
    await ensureDummyData()
    const status = await SupplyStatus.find().lean()
    res.json({ success: true, data: status })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching supply status' })
  }
})

router.get('/analytics', protect, async (req, res) => {
  try {
    const analytics = buildAnalytics()
    res.json({ success: true, data: analytics })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching analytics' })
  }
})

router.get('/map', protect, async (req, res) => {
  try {
    await ensureDummyData()
    const [tanks, leaks] = await Promise.all([
      WaterTank.find().select('tankId name location currentLevel status').lean(),
      LeakageAlert.find().select('alertId zone location severity status').lean(),
    ])
    res.json({ success: true, data: { tanks, leaks } })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching map data' })
  }
})

router.post('/control', protect, async (req, res) => {
  try {
    const { zone, action } = req.body
    if (!zone || !action) {
      return res.status(400).json({ success: false, message: 'Zone and action are required' })
    }

    const status = await SupplyStatus.findOne({ zone })
    if (!status) {
      return res.status(404).json({ success: false, message: 'Supply zone not found' })
    }

    status.flowState = action === 'open' ? 'normal' : action === 'restrict' ? 'restricted' : 'maintenance'
    status.valveOpen = action === 'open'
    status.lastChecked = new Date()
    await status.save()

    res.json({
      success: true,
      data: {
        zone: status.zone,
        flowState: status.flowState,
        valveOpen: status.valveOpen,
        lastChecked: status.lastChecked,
      },
      message: `Supply status updated for ${zone}`,
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error updating supply control' })
  }
})

module.exports = router
