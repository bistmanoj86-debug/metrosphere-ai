const express = require('express')
const router = express.Router()
const { protect } = require('../middleware/auth')

router.get('/data', protect, async (req, res) => {
  try {
    res.json({
      success: true,
      data: {
        totalWaste: 850,
        collected: 820,
        recycling: 340,
        composting: 180,
        landfill: 300,
        efficiency: 96.5,
      },
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching waste data' })
  }
})

router.get('/bins', protect, async (req, res) => {
  try {
    const bins = Array.from({ length: 20 }, (_, i) => ({
      id: `BIN${String(i + 1).padStart(3, '0')}`,
      location: { lat: 12.97 + Math.random() * 0.06, lng: 77.59 + Math.random() * 0.06 },
      fillLevel: Math.floor(Math.random() * 100),
      status: Math.random() > 0.8 ? 'full' : 'normal',
      lastCollected: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000),
    }))
    res.json({ success: true, data: bins })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching bin data' })
  }
})

router.get('/routes', protect, async (req, res) => {
  try {
    res.json({
      success: true,
      data: {
        activeRoutes: 12,
        optimizedRoutes: 8,
        fuelSaved: 15,
        timeSaved: 20,
        routes: [
          { id: 'R001', name: 'North Zone Collection', vehicles: 3, status: 'active' },
          { id: 'R002', name: 'South Zone Collection', vehicles: 4, status: 'active' },
        ],
      },
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching routes' })
  }
})

module.exports = router
