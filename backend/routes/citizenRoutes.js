const express = require('express')
const router = express.Router()
const { protect } = require('../middleware/auth')

router.get('/complaints', protect, async (req, res) => {
  try {
    const { status, category } = req.query
    const complaints = [
      { id: 'C001', title: 'Pothole on Main Road', category: 'roads', status: 'in_progress', location: { lat: 12.9716, lng: 77.5946 }, createdAt: new Date() },
      { id: 'C002', title: 'Street Light Not Working', category: 'electricity', status: 'resolved', location: { lat: 12.9750, lng: 77.6000 }, createdAt: new Date() },
      { id: 'C003', title: 'Garbage Collection Delay', category: 'sanitation', status: 'pending', location: { lat: 12.9800, lng: 77.6100 }, createdAt: new Date() },
    ]
    res.json({ success: true, data: complaints })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching complaints' })
  }
})

router.post('/complaints', protect, async (req, res) => {
  try {
    const { title, description, category, location, images } = req.body
    const complaint = {
      id: `C${Date.now()}`,
      title,
      description,
      category,
      location,
      images,
      status: 'pending',
      createdAt: new Date(),
      userId: req.user.id,
    }
    res.status(201).json({ success: true, data: complaint })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error creating complaint' })
  }
})

router.get('/services', protect, async (req, res) => {
  try {
    const services = [
      { id: 'S001', name: 'Water Connection', status: 'available', processingTime: '5 days' },
      { id: 'S002', name: 'Building Permit', status: 'available', processingTime: '15 days' },
      { id: 'S003', name: 'Property Tax', status: 'available', processingTime: 'instant' },
    ]
    res.json({ success: true, data: services })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching services' })
  }
})

router.get('/city-info', protect, async (req, res) => {
  try {
    res.json({
      success: true,
      data: {
        population: 12400000,
        area: 741,
        zones: 8,
        emergencyContacts: {
          police: 100,
          ambulance: 108,
          fire: 101,
        },
        helplines: {
          traffic: 103,
          water: 1916,
          electricity: 1912,
        },
      },
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching city info' })
  }
})

module.exports = router
