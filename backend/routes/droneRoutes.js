const express = require('express')
const router = express.Router()
const { protect } = require('../middleware/auth')

router.get('/', protect, async (req, res) => {
  try {
    const drones = [
      { id: 'DR001', name: 'Surveillance Alpha', status: 'flying', battery: 78, altitude: 120, speed: 25 },
      { id: 'DR002', name: 'Traffic Monitor Beta', status: 'stationary', battery: 45, altitude: 80, speed: 0 },
      { id: 'DR003', name: 'Emergency Response Gamma', status: 'flying', battery: 92, altitude: 150, speed: 35 },
    ]
    res.json({ success: true, data: drones })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching drones' })
  }
})

router.get('/locations', protect, async (req, res) => {
  try {
    const locations = [
      { droneId: 'DR001', lat: 12.9716, lng: 77.5946, timestamp: new Date() },
      { droneId: 'DR002', lat: 12.9750, lng: 77.6000, timestamp: new Date() },
      { droneId: 'DR003', lat: 12.9800, lng: 77.6100, timestamp: new Date() },
    ]
    res.json({ success: true, data: locations })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching drone locations' })
  }
})

router.get('/aerial-traffic', protect, async (req, res) => {
  try {
    res.json({
      success: true,
      data: {
        vehiclesDetected: 245,
        congestionAreas: 3,
        accidents: 0,
        averageSpeed: 45,
      },
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching aerial traffic' })
  }
})

module.exports = router
