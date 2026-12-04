const express = require('express')
const router = express.Router()
const { protect } = require('../middleware/auth')
const StreetLight = require('../models/StreetLight')
const EnergyLog = require('../models/EnergyLog')
const FaultReport = require('../models/FaultReport')
const MotionEvent = require('../models/MotionEvent')
const {
  buildStreetLights,
  buildEnergyLogs,
  buildFaultReports,
  buildMotionEvents,
  buildAnalytics,
} = require('../utils/streetLightingGenerator')

const randomBetween = (min, max) => Math.round(min + Math.random() * (max - min))
const randomChoice = (items) => items[Math.floor(Math.random() * items.length)]

const getStreetLightDocs = async () => {
  const count = await StreetLight.countDocuments()
  if (count === 0) {
    return buildStreetLights()
  }
  return StreetLight.find().lean()
}

const buildSummary = async (lights) => {
  const totalLights = lights.length
  const active = lights.filter((light) => light.status === 'on').length
  const smartLights = lights.filter((light) => light.mode === 'auto').length
  const maintenance = await FaultReport.countDocuments({ status: { $in: ['open', 'investigating'] } })
  const energySaving = Math.min(65, Math.max(20, Math.round((smartLights / Math.max(totalLights, 1)) * 100)))

  return {
    totalLights,
    active,
    maintenance,
    energySaving,
    smartLights,
  }
}

const buildAnalyticsResponse = async () => {
  const logCount = await EnergyLog.countDocuments()
  if (logCount === 0) {
    return buildAnalytics()
  }

  const logs = await EnergyLog.find().sort({ timestamp: 1 }).lean()
  const aggregation = {}

  logs.forEach((log) => {
    const label = log.timestamp.toLocaleDateString('en-US', { weekday: 'short' })
    if (!aggregation[label]) {
      aggregation[label] = { day: label, energyConsumption: 0, motionEvents: 0, avgBrightness: 0, count: 0 }
    }

    aggregation[label].energyConsumption += log.energyConsumedWh
    aggregation[label].motionEvents += log.eventType === 'motion-trigger' ? 1 : 0
    aggregation[label].avgBrightness += log.brightness || 0
    aggregation[label].count += 1
  })

  return Object.values(aggregation).map((entry) => ({
    day: entry.day,
    energyConsumption: Math.round(entry.energyConsumption / Math.max(entry.count, 1)),
    motionEvents: entry.motionEvents,
    avgBrightness: Math.round(entry.avgBrightness / Math.max(entry.count, 1)),
    savingsPercentage: randomBetween(24, 40),
  }))
}

router.get('/usage', protect, async (req, res) => {
  try {
    const { zone, period = '24h' } = req.query
    res.json({
      success: true,
      data: {
        totalConsumption: 4200,
        peakDemand: 5200,
        avgLoad: 3800,
        renewable: 1200,
        gridStability: 98.5,
        zones: [
          { name: 'Zone A', consumption: 1200, status: 'normal' },
          { name: 'Zone B', consumption: 950, status: 'normal' },
          { name: 'Zone C', consumption: 1100, status: 'high' },
          { name: 'Zone D', consumption: 950, status: 'normal' },
        ],
      },
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching energy data' })
  }
})

router.get('/street-lights', protect, async (req, res) => {
  try {
    const lights = await getStreetLightDocs()
    const summary = await buildSummary(lights)
    res.json({ success: true, data: summary })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching street light data' })
  }
})

router.get('/street-lights/status', protect, async (req, res) => {
  try {
    const lights = await getStreetLightDocs()
    res.json({ success: true, data: lights })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching street light status' })
  }
})

router.get('/street-lights/analytics', protect, async (req, res) => {
  try {
    const analytics = await buildAnalyticsResponse()
    res.json({ success: true, data: analytics })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching street light analytics' })
  }
})

router.get('/street-lights/map', protect, async (req, res) => {
  try {
    const lights = await getStreetLightDocs()
    const mapData = lights.map((light) => ({
      lightId: light.lightId,
      name: light.name,
      zone: light.zone,
      status: light.status,
      mode: light.mode,
      brightness: light.brightness,
      location: light.location,
    }))
    res.json({ success: true, data: mapData })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching street light map data' })
  }
})

router.get('/street-lights/motion-events', protect, async (req, res) => {
  try {
    const count = await MotionEvent.countDocuments()
    if (count === 0) {
      return res.json({ success: true, data: buildMotionEvents() })
    }

    const events = await MotionEvent.find().sort({ detectedAt: -1 }).limit(15).lean()
    res.json({ success: true, data: events })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching motion events' })
  }
})

router.get('/street-lights/faults', protect, async (req, res) => {
  try {
    const count = await FaultReport.countDocuments()
    if (count === 0) {
      return res.json({ success: true, data: buildFaultReports() })
    }

    const reports = await FaultReport.find().sort({ detectedAt: -1 }).limit(8).lean()
    res.json({ success: true, data: reports })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching fault reports' })
  }
})

router.put('/street-lights/:lightId', protect, async (req, res) => {
  try {
    const { status, mode, brightness } = req.body
    const light = await StreetLight.findOne({ lightId: req.params.lightId })

    if (!light) {
      return res.status(404).json({ success: false, message: 'Street light not found' })
    }

    if (status) {
      light.status = status
    }
    if (mode) {
      light.mode = mode
    }
    if (typeof brightness === 'number') {
      light.brightness = Math.max(0, Math.min(100, brightness))
    }
    light.lastUpdated = new Date()
    await light.save()

    res.json({ success: true, data: light })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error updating street light' })
  }
})

router.post('/street-lights/simulate-motion', protect, async (req, res) => {
  try {
    const lights = await getStreetLightDocs()
    const sample = randomChoice(lights)
    const eventData = {
      eventId: `ME-${String(Date.now()).slice(-6)}`,
      lightId: sample.lightId,
      location: sample.location,
      detectedAt: new Date(),
      motionLevel: randomBetween(60, 99),
      triggered: true,
    }

    const count = await MotionEvent.countDocuments()
    if (count > 0) {
      await MotionEvent.create(eventData)
      await EnergyLog.create({
        lightId: sample.lightId,
        timestamp: eventData.detectedAt,
        energyConsumedWh: randomBetween(90, 220),
        eventType: 'motion-trigger',
        brightness: sample.brightness,
      })

      if (sample.mode === 'auto') {
        await StreetLight.updateOne({ lightId: sample.lightId }, { status: 'on', lastUpdated: new Date() })
      }
    }

    res.json({ success: true, data: eventData })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error simulating motion event' })
  }
})

router.get('/renewable', protect, async (req, res) => {
  try {
    res.json({
      success: true,
      data: {
        solar: { capacity: 5000, current: 3200, efficiency: 78 },
        wind: { capacity: 3000, current: 1800, efficiency: 65 },
        hydro: { capacity: 2000, current: 1500, efficiency: 82 },
        totalRenewable: 6500,
        percentage: 32,
      },
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching renewable data' })
  }
})

module.exports = router
