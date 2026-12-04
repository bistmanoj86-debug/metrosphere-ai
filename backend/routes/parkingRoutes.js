const express = require('express')
const router = express.Router()
const { protect } = require('../middleware/auth')

router.get('/lots', protect, async (req, res) => {
  try {
    const lots = [
      { id: 'PL001', name: 'City Center Parking', total: 500, occupied: 420, available: 80, price: 30 },
      { id: 'PL002', name: 'Mall Complex Parking', total: 800, occupied: 650, available: 150, price: 40 },
      { id: 'PL003', name: 'Railway Station Parking', total: 300, occupied: 280, available: 20, price: 25 },
    ]
    res.json({ success: true, data: lots })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching parking lots' })
  }
})

router.get('/lots/:id/slots', protect, async (req, res) => {
  try {
    const slots = Array.from({ length: 50 }, (_, i) => ({
      id: `S${String(i + 1).padStart(3, '0')}`,
      status: Math.random() > 0.7 ? 'occupied' : 'available',
      type: Math.random() > 0.9 ? 'disabled' : 'regular',
    }))
    res.json({ success: true, data: slots })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching slots' })
  }
})

router.get('/heatmap', protect, async (req, res) => {
  try {
    const heatmap = Array.from({ length: 30 }, () => ({
      lat: 12.97 + Math.random() * 0.06,
      lng: 77.59 + Math.random() * 0.06,
      intensity: Math.floor(Math.random() * 100),
    }))
    res.json({ success: true, data: heatmap })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error generating heatmap' })
  }
})

module.exports = router
