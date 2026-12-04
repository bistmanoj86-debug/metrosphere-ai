const express = require('express')
const router = express.Router()
const { protect } = require('../middleware/auth')

router.get('/buses', protect, async (req, res) => {
  try {
    const buses = [
      { id: 'BUS001', route: 'Route 201', currentLocation: { lat: 12.9716, lng: 77.5946 }, passengers: 45, capacity: 60, status: 'on_time' },
      { id: 'BUS002', route: 'Route 315', currentLocation: { lat: 12.9750, lng: 77.6000 }, passengers: 32, capacity: 60, status: 'delayed' },
      { id: 'BUS003', route: 'Route 402', currentLocation: { lat: 12.9800, lng: 77.6100 }, passengers: 58, capacity: 60, status: 'on_time' },
    ]
    res.json({ success: true, data: buses })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching buses' })
  }
})

router.get('/metro', protect, async (req, res) => {
  try {
    const metro = [
      { line: 'Purple Line', status: 'operational', stations: 24, trains: 18 },
      { line: 'Green Line', status: 'operational', stations: 32, trains: 22 },
      { line: 'Yellow Line', status: 'maintenance', stations: 15, trains: 0 },
    ]
    res.json({ success: true, data: metro })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching metro data' })
  }
})

router.get('/eta', protect, async (req, res) => {
  try {
    const { routeId, stopId } = req.query
    res.json({
      success: true,
      routeId,
      stopId,
      eta: Math.floor(Math.random() * 15) + 2,
      nextBus: '3 min',
      crowdLevel: Math.random() > 0.5 ? 'moderate' : 'low',
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching ETA' })
  }
})

router.get('/passengers', protect, async (req, res) => {
  try {
    const data = Array.from({ length: 12 }, (_, i) => ({
      hour: `${i * 2}:00`,
      bus: Math.floor(Math.random() * 500) + 200,
      metro: Math.floor(Math.random() * 800) + 400,
    }))
    res.json({ success: true, data })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching passenger data' })
  }
})

router.get('/ticketing', protect, async (req, res) => {
  try {
    res.json({
      success: true,
      data: {
        totalTickets: 15420,
        smartCardUsage: 78,
        mobileAppUsage: 15,
        cashPayments: 7,
        revenue: 124500,
      },
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching ticketing data' })
  }
})

router.get('/ev', protect, async (req, res) => {
  try {
    res.json({
      success: true,
      data: {
        totalEVs: 245,
        chargingStations: 45,
        activeCharging: 32,
        avgChargeTime: 45,
        energyConsumed: 1250,
      },
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching EV data' })
  }
})

module.exports = router
