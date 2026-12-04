const express = require('express')
const router = express.Router()
const { protect } = require('../middleware/auth')

router.get('/overview', protect, async (req, res) => {
  try {
    res.json({
      success: true,
      data: {
        traffic: { score: 78, trend: 'improving' },
        pollution: { score: 65, trend: 'stable' },
        energy: { score: 82, trend: 'improving' },
        safety: { score: 91, trend: 'improving' },
        transport: { score: 75, trend: 'stable' },
        overall: { score: 78, trend: 'improving' },
      },
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching analytics' })
  }
})

router.get('/reports', protect, async (req, res) => {
  try {
    res.json({
      success: true,
      data: [
        { id: 'R001', title: 'Monthly Traffic Report', type: 'traffic', date: new Date(), status: 'generated' },
        { id: 'R002', title: 'Environmental Impact Analysis', type: 'pollution', date: new Date(), status: 'generated' },
        { id: 'R003', title: 'Emergency Response Performance', type: 'emergency', date: new Date(), status: 'pending' },
      ],
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching reports' })
  }
})

module.exports = router
