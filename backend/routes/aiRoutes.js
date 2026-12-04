const express = require('express')
const axios = require('axios')
const { body, validationResult } = require('express-validator')
const { protect } = require('../middleware/auth')
const { generateAssistantResponse, hasGeminiConfig } = require('../services/geminiService')
const {
  Prediction,
  AIAnalytics,
  TrafficForecast,
  PollutionForecast,
  EmergencyPrediction,
} = require('../models/AIPrediction')

const router = express.Router()

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000'

const randomBetween = (min, max) => min + Math.random() * (max - min)
const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

const callAIService = async (path, { method = 'get', params = {}, data = {} } = {}) => {
  try {
    const response = await axios({
      url: `${AI_SERVICE_URL}${path}`,
      method,
      params,
      data,
      timeout: 12000,
    })
    return response.data
  } catch (error) {
    return null
  }
}

const persist = async (Model, payload) => {
  try {
    await Model.create(payload)
  } catch (error) {
    // Predictions should keep serving even when local Mongo is unavailable.
  }
}

const categoryForAqi = (aqi) => {
  if (aqi <= 50) return 'Good'
  if (aqi <= 100) return 'Moderate'
  if (aqi <= 150) return 'Unhealthy for Sensitive Groups'
  if (aqi <= 200) return 'Unhealthy'
  return 'Very Unhealthy'
}

const buildTrafficPrediction = (hours = 24) => {
  const now = new Date()
  return Array.from({ length: hours }, (_, index) => {
    const hour = (now.getHours() + index) % 24
    const peakBoost = (hour >= 7 && hour <= 10) || (hour >= 17 && hour <= 20) ? 32 : 0
    const nightDrop = hour >= 22 || hour <= 5 ? -24 : 0
    const congestion = Math.round(clamp(48 + peakBoost + nightDrop + randomBetween(-10, 12), 8, 96))
    return {
      time: `${hour.toString().padStart(2, '0')}:00`,
      predicted_congestion: congestion,
      predicted_speed: Math.round(clamp(72 - congestion * 0.55 + randomBetween(-4, 4), 12, 78)),
      predicted_vehicles: Math.round(700 + congestion * 58 + randomBetween(-180, 220)),
      confidence: Number(randomBetween(0.84, 0.96).toFixed(2)),
    }
  })
}

const buildAqiForecast = (days = 7) => (
  Array.from({ length: days }, (_, index) => {
    const date = new Date(Date.now() + index * 24 * 60 * 60 * 1000)
    const aqi = Math.round(clamp(126 + Math.sin(index * 0.9) * 18 + randomBetween(-12, 16), 55, 210))
    const pm25 = Number(clamp(aqi * 0.42 + randomBetween(-5, 6), 12, 95).toFixed(1))
    return {
      date: index === 0 ? 'Today' : index === 1 ? 'Tomorrow' : date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      predicted_aqi: aqi,
      predicted_pm25: pm25,
      predicted_pm10: Number((pm25 * 1.74).toFixed(1)),
      category: categoryForAqi(aqi),
      confidence: Number(randomBetween(0.83, 0.94).toFixed(2)),
    }
  })
)

const buildAccidentRisk = () => {
  const riskScore = Number(randomBetween(0.38, 0.82).toFixed(2))
  return {
    zone: riskScore > 0.68 ? 'Central Corridor' : 'North Transit Loop',
    riskScore,
    category: riskScore > 0.68 ? 'High' : riskScore > 0.48 ? 'Medium' : 'Low',
    predictedIncidents: Math.max(1, Math.round(riskScore * 7)),
    confidence: Number(randomBetween(0.84, 0.93).toFixed(2)),
    advice: riskScore > 0.68
      ? 'Increase patrol density and activate adaptive speed advisories.'
      : 'Continue signal optimization and monitor high-turn junctions.',
  }
}

const buildEmergencyProbability = () => {
  const probability = Number(randomBetween(0.12, 0.58).toFixed(2))
  return {
    zone: probability > 0.42 ? 'Event District' : 'Core Command',
    probability,
    category: probability > 0.42 ? 'Elevated' : probability > 0.24 ? 'Guarded' : 'Low',
    confidence: Number(randomBetween(0.85, 0.95).toFixed(2)),
    recommendation: probability > 0.42
      ? 'Stage rapid response teams near crowd clusters and priority routes.'
      : 'Maintain readiness and continue multi-sensor monitoring.',
  }
}

const buildCrowdForecast = () => (
  Array.from({ length: 8 }, (_, index) => ({
    zone: ['Downtown', 'Metro Hub', 'Stadium', 'Tech Park', 'Market', 'Airport', 'University', 'Harbor'][index],
    density: Math.round(clamp(42 + Math.sin(index) * 24 + randomBetween(-8, 11), 12, 96)),
    confidence: Number(randomBetween(0.82, 0.94).toFixed(2)),
  }))
)

const buildEnergyForecast = () => (
  Array.from({ length: 12 }, (_, index) => ({
    time: `${((new Date().getHours() + index * 2) % 24).toString().padStart(2, '0')}:00`,
    predicted_mw: Number(clamp(3.6 + Math.sin(index / 2) * 0.7 + randomBetween(-0.18, 0.22), 2.7, 5.2).toFixed(2)),
    optimization_saving: Math.round(clamp(10 + Math.cos(index) * 4 + randomBetween(-2, 3), 5, 20)),
  }))
)

const buildTrendAnalytics = () => (
  Array.from({ length: 7 }, (_, index) => ({
    period: `Day ${index + 1}`,
    traffic: Math.round(clamp(66 + index * 3 + randomBetween(-5, 7), 35, 96)),
    pollution: Math.round(clamp(58 + Math.sin(index) * 14 + randomBetween(-4, 6), 28, 90)),
    energy: Math.round(clamp(70 + Math.cos(index / 2) * 10 + randomBetween(-3, 5), 40, 96)),
    value: Math.round(clamp(72 + index * 3 + randomBetween(-5, 6), 40, 98)),
  }))
)

const buildPredictiveHeatmap = () => [
  { id: 'zone-a', label: 'Downtown', risk: 0.88, color: '#ef4444' },
  { id: 'zone-b', label: 'Northern Grid', risk: 0.71, color: '#f59e0b' },
  { id: 'zone-c', label: 'Harbor District', risk: 0.53, color: '#facc15' },
  { id: 'zone-d', label: 'Green Loop', risk: 0.36, color: '#22c55e' },
  { id: 'zone-e', label: 'Tech Corridor', risk: 0.64, color: '#38bdf8' },
  { id: 'zone-f', label: 'Event Spine', risk: 0.79, color: '#fb7185' },
]

const buildSmartAlerts = () => ([
  { id: `SA-${Date.now()}-1`, title: 'Traffic Surge Predicted', detail: 'Adaptive routing recommended for Outer Ring Road in the next 45 minutes.', severity: 'high', confidence: 0.94 },
  { id: `SA-${Date.now()}-2`, title: 'AQI Watch', detail: 'PM2.5 forecast crosses advisory threshold in industrial belt tomorrow.', severity: 'medium', confidence: 0.89 },
  { id: `SA-${Date.now()}-3`, title: 'Energy Optimization', detail: 'Shift noncritical loads to distributed solar window between 11:00 and 14:00.', severity: 'low', confidence: 0.91 },
])

const buildRecommendations = () => ([
  { id: 'R001', category: 'traffic', priority: 'high', action: 'Activate smart routing for peak corridors', impact: 'Reduce congestion by 18%', confidence: 0.93 },
  { id: 'R002', category: 'energy', priority: 'medium', action: 'Enable adaptive LED dimming', impact: 'Save 12% grid load', confidence: 0.88 },
  { id: 'R003', category: 'pollution', priority: 'medium', action: 'Deploy air quality sprayers near Sector 6', impact: 'Lower PM2.5 by 9%', confidence: 0.86 },
  { id: 'R004', category: 'emergency', priority: 'high', action: 'Pre-position response units near event district', impact: 'Improve response time by 2.4 minutes', confidence: 0.9 },
])

const normalizeTraffic = (aiResponse) => {
  const source = aiResponse?.data || aiResponse
  const rows = source?.predictions || source?.forecast || source
  if (!Array.isArray(rows)) return buildTrafficPrediction()

  return rows.map((item, index) => ({
    time: item.time || item.hour || `${index.toString().padStart(2, '0')}:00`,
    predicted_congestion: Math.round(item.predicted_congestion ?? item.congestion ?? 0),
    predicted_speed: Math.round(item.predicted_speed ?? item.speed ?? 0),
    predicted_vehicles: Math.round(item.predicted_vehicles ?? item.vehicles ?? 0),
    confidence: Number((item.confidence ?? 0.88).toFixed ? item.confidence.toFixed(2) : item.confidence),
  }))
}

const normalizeAqi = (aiResponse) => {
  const source = aiResponse?.data || aiResponse
  const rows = source?.predictions || source?.forecast || source
  if (!Array.isArray(rows)) return buildAqiForecast()

  return rows.map((item, index) => ({
    date: index === 0 ? 'Today' : index === 1 ? 'Tomorrow' : item.date,
    predicted_aqi: Math.round(item.predicted_aqi ?? item.aqi ?? 0),
    predicted_pm25: Number((item.predicted_pm25 ?? item.pm25 ?? 0).toFixed(1)),
    predicted_pm10: Number((item.predicted_pm10 ?? item.pm10 ?? 0).toFixed(1)),
    category: categoryForAqi(item.predicted_aqi ?? item.aqi ?? 0),
    confidence: Number((item.confidence ?? 0.88).toFixed ? item.confidence.toFixed(2) : item.confidence),
  }))
}

router.get('/insights', protect, async (req, res) => {
  const payload = {
    trafficTrend: 'increasing',
    pollutionTrend: 'guarded',
    emergencyRisk: 'low',
    energyEfficiency: 87,
    confidence: 0.91,
    generatedAt: new Date(),
    recommendations: buildRecommendations(),
  }
  await persist(AIAnalytics, payload)
  res.json({ success: true, data: payload })
})

router.get('/predictions', protect, async (req, res) => {
  const type = req.query.type || 'traffic'
  const data = type === 'aqi' ? buildAqiForecast() : buildTrafficPrediction()
  await persist(Prediction, { type, data, generatedAt: new Date() })
  res.json({ success: true, type, data })
})

router.get('/predict/traffic', protect, async (req, res) => {
  const aiResponse = await callAIService('/predict/traffic', { method: 'post', data: { zone_id: 'city_center', hours: 24 } })
  const data = normalizeTraffic(aiResponse)
  await persist(TrafficForecast, { zone: 'city_center', data, generatedAt: new Date(), source: aiResponse ? 'fastapi' : 'node-fallback' })
  res.json({ success: true, data })
})

router.get('/predict/aqi', protect, async (req, res) => {
  const aiResponse = await callAIService('/predict/pollution', { method: 'post', data: { zone_id: 'city_center', days: 7 } })
  const data = normalizeAqi(aiResponse)
  await persist(PollutionForecast, { zone: 'city_center', data, generatedAt: new Date(), source: aiResponse ? 'fastapi' : 'node-fallback' })
  res.json({ success: true, data })
})

router.get('/predict/accident-risk', protect, async (req, res) => {
  const aiResponse = await callAIService('/predict/accident-risk', { method: 'post', data: { zone_id: 'city_center', hours: 12 } })
  const data = aiResponse?.data || aiResponse?.prediction || buildAccidentRisk()
  await persist(EmergencyPrediction, { type: 'accident-risk', data, generatedAt: new Date() })
  res.json({ success: true, data })
})

router.get('/predict/emergency-probability', protect, async (req, res) => {
  const aiResponse = await callAIService('/predict/emergency-probability', { method: 'post', data: { zone_id: 'city_center', horizon_hours: 24 } })
  const data = aiResponse?.data || aiResponse?.prediction || buildEmergencyProbability()
  await persist(EmergencyPrediction, { type: 'emergency-probability', data, generatedAt: new Date() })
  res.json({ success: true, data })
})

router.get('/predict/crowd-density', protect, async (req, res) => {
  const aiResponse = await callAIService('/predict/crowd-density', { method: 'post', data: { zone_id: 'city_center', hours: 12 } })
  res.json({ success: true, data: aiResponse?.data || aiResponse?.forecast || buildCrowdForecast() })
})

router.get('/predict/energy-consumption', protect, async (req, res) => {
  const aiResponse = await callAIService('/predict/energy', { method: 'post', data: { zone_id: 'city_center', hours: 24 } })
  res.json({ success: true, data: aiResponse?.data || aiResponse?.forecast || buildEnergyForecast() })
})

router.get('/trend/future', protect, async (req, res) => {
  const aiResponse = await callAIService('/forecast/future-trends', { method: 'post', data: { horizon_days: 7 } })
  res.json({ success: true, data: aiResponse?.data || aiResponse?.trends || buildTrendAnalytics() })
})

router.get('/heatmap/predictive', protect, async (req, res) => {
  const aiResponse = await callAIService('/forecast/predictive-heatmap', { method: 'post', data: { zone_id: 'city_center' } })
  res.json({ success: true, data: aiResponse?.data || aiResponse?.zones || buildPredictiveHeatmap() })
})

router.get('/alerts/smart', protect, async (req, res) => {
  const aiResponse = await callAIService('/alerts/smart', { method: 'post', data: { zone_id: 'city_center' } })
  res.json({ success: true, data: aiResponse?.data || aiResponse?.alerts || buildSmartAlerts() })
})

router.get('/recommendations', protect, async (req, res) => {
  const aiResponse = await callAIService('/recommendations')
  const data = aiResponse?.data || aiResponse?.recommendations || buildRecommendations()
  res.json({ success: true, data })
})

router.get('/anomalies', protect, async (req, res) => {
  const data = [
    { id: 'A001', type: 'traffic', severity: 'high', description: 'Unusual congestion at MG Road', detectedAt: new Date(), confidence: 0.91 },
    { id: 'A002', type: 'energy', severity: 'medium', description: 'Unexpected load spike in Zone B', detectedAt: new Date(), confidence: 0.87 },
  ]
  res.json({ success: true, data })
})

router.get('/chat/status', (req, res) => {
  res.json({
    success: true,
    provider: hasGeminiConfig() ? 'gemini' : 'unconfigured',
    geminiConfigured: hasGeminiConfig(),
    timestamp: new Date(),
  })
})

router.post(
  '/chat',
  [
    body('message')
      .isString()
      .trim()
      .isLength({ min: 1, max: 4000 })
      .withMessage('Message must be between 1 and 4000 characters.'),
    body('context').optional().isObject(),
    body('history').optional().isArray({ max: 20 }),
  ],
  async (req, res) => {
    const errors = validationResult(req)

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Invalid AI assistant request.',
        errors: errors.array(),
      })
    }

    const { message, context, history } = req.body
    const geminiResponse = await generateAssistantResponse({ message, context, history })

    if (geminiResponse.success && geminiResponse.source === 'gemini') {
      return res.json({
        success: true,
        message: geminiResponse.message,
        provider: geminiResponse.source,
        model: geminiResponse.model,
        context,
        timestamp: new Date(),
      })
    }

    const statusCode = geminiResponse.source === 'gemini-unconfigured' ? 503 : 502

    return res.status(statusCode).json({
      success: false,
      message: geminiResponse.message || 'MetroSphere AI Assistant is unavailable.',
      provider: geminiResponse.source,
      errorCode: geminiResponse.errorCode,
      details: geminiResponse.details,
      context,
      timestamp: new Date(),
    })
  },
)

router.get('/digital-twin', protect, async (req, res) => {
  res.json({
    success: true,
    data: {
      cityModel: 'MetroSphere_Digital_Twin_v2.2',
      lastUpdated: new Date(),
      zones: 8,
      roads: 4500,
      sensors: 2500,
      predictionAccuracy: 94.2,
    },
  })
})

router.get('/city-behavior', protect, async (req, res) => {
  res.json({
    success: true,
    data: {
      mobilityIndex: 82,
      publicSentiment: 'stable',
      serviceDemand: 'moderate',
      peakActivityWindow: '17:00-20:00',
      patterns: [
        { label: 'Transit adoption', value: 74, trend: '+6%' },
        { label: 'Citizen requests', value: 128, trend: '-4%' },
        { label: 'Event pressure', value: 41, trend: '+9%' },
      ],
      generatedAt: new Date(),
    },
  })
})

router.get('/mobility', protect, async (req, res) => {
  res.json({
    success: true,
    data: {
      corridors: buildTrafficPrediction(8),
      modalSplit: [
        { mode: 'Bus', share: 34 },
        { mode: 'Metro', share: 28 },
        { mode: 'Private', share: 25 },
        { mode: 'Walk/Bike', share: 13 },
      ],
      recommendation: 'Keep adaptive routing active for the central evening peak.',
      generatedAt: new Date(),
    },
  })
})

router.get('/smart-recommendations', protect, async (req, res) => {
  res.json({
    success: true,
    data: buildRecommendations(),
  })
})

router.post('/voice', protect, async (req, res) => {
  res.json({
    success: true,
    data: {
      transcript: 'Voice command received',
      intent: 'city_status_query',
      confidence: 0.86,
      response: 'MetroSphere voice command pipeline is online in simulated mode.',
    },
  })
})

router.get('/blockchain', protect, async (req, res) => {
  res.json({
    success: true,
    data: [
      { id: 'BC-001', event: 'Sensor calibration proof', hash: '0x7f31a9c4', status: 'verified', timestamp: new Date() },
      { id: 'BC-002', event: 'Emergency action audit', hash: '0x8ad22e11', status: 'verified', timestamp: new Date() },
      { id: 'BC-003', event: 'Energy dispatch record', hash: '0x2b95df80', status: 'verified', timestamp: new Date() },
    ],
  })
})

router.get('/edge', protect, async (req, res) => {
  res.json({
    success: true,
    data: {
      onlineNodes: 248,
      inferenceLatencyMs: 38,
      modelDrift: 0.04,
      edgeLoad: 67,
      alerts: buildSmartAlerts().slice(0, 2),
      generatedAt: new Date(),
    },
  })
})

module.exports = router
