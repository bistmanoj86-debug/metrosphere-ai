const zones = ['Downtown Boulevard', 'Harbor District', 'North Avenue', 'East Gate', 'West Park', 'Midtown Loop']

const randomBetween = (min, max) => Math.round(min + Math.random() * (max - min))
const randomChoice = (items) => items[Math.floor(Math.random() * items.length)]

const buildStreetLights = () => {
  const baseLat = 40.7
  const baseLng = -74.0

  return Array.from({ length: 28 }, (_, index) => {
    const zone = zones[index % zones.length]
    const lat = baseLat + (index % 5) * 0.015
    const lng = baseLng + Math.floor(index / 5) * 0.022

    const status = randomChoice(['on', 'off', 'dimmed'])
    const mode = randomChoice(['auto', 'manual'])

    return {
      lightId: `SL-${String(index + 1).padStart(3, '0')}`,
      name: `${zone} Street Light ${index + 1}`,
      zone,
      location: {
        lat,
        lng,
        description: `${zone} corridor near ${index + 1}th block`,
      },
      status,
      mode,
      brightness: status === 'off' ? 0 : randomBetween(40, 100),
      energyUsageRate: randomBetween(8, 18),
      motionSensorActive: true,
      lastMotionAt: new Date(Date.now() - randomBetween(0, 1000) * 1000 * 60),
      lastUpdated: new Date(Date.now() - randomBetween(0, 30) * 1000 * 60),
    }
  })
}

const buildEnergyLogs = () => {
  const events = ['activation', 'deactivation', 'motion-trigger', 'dimmed', 'fault', 'maintenance']
  const lights = buildStreetLights()

  return lights.flatMap((light) =>
    Array.from({ length: 4 }, (_, index) => ({
      lightId: light.lightId,
      timestamp: new Date(Date.now() - (index * 90 + randomBetween(0, 60)) * 60 * 1000),
      energyConsumedWh: randomBetween(80, 220),
      eventType: randomChoice(events),
      brightness: light.brightness,
    }))
  )
}

const buildFaultReports = () => [
  {
    reportId: 'FR-001',
    lightId: 'SL-005',
    location: { lat: 40.74, lng: -73.98, description: 'Harbor District - North Pier' },
    severity: 'high',
    status: 'open',
    detectedAt: new Date(Date.now() - 1000 * 60 * 55),
    description: 'LED driver overheating and flickering detected',
    assignedTeam: 'Electrical Response',
  },
  {
    reportId: 'FR-002',
    lightId: 'SL-012',
    location: { lat: 40.69, lng: -73.94, description: 'West Park - Pavilion Entrance' },
    severity: 'medium',
    status: 'investigating',
    detectedAt: new Date(Date.now() - 1000 * 60 * 130),
    description: 'Sensor alignment issue causing intermittent motion events',
    assignedTeam: 'Field Operations',
  },
  {
    reportId: 'FR-003',
    lightId: 'SL-021',
    location: { lat: 40.72, lng: -73.91, description: 'Downtown Boulevard - Tech Plaza' },
    severity: 'low',
    status: 'resolved',
    detectedAt: new Date(Date.now() - 1000 * 60 * 220),
    description: 'Routine inspection found loose wiring connection',
    assignedTeam: 'Maintenance Team',
  },
]

const buildMotionEvents = () => {
  const lights = buildStreetLights()

  return lights.slice(0, 10).map((light, index) => ({
    eventId: `ME-${String(index + 1).padStart(3, '0')}`,
    lightId: light.lightId,
    location: light.location,
    detectedAt: new Date(Date.now() - randomBetween(0, 45) * 60 * 1000),
    motionLevel: randomBetween(60, 98),
    triggered: true,
  }))
}

const buildAnalytics = () => {
  const periods = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

  return periods.map((day) => ({
    day,
    energyConsumption: randomBetween(870, 1020),
    motionEvents: randomBetween(18, 39),
    avgBrightness: randomBetween(55, 92),
    savingsPercentage: randomBetween(24, 41),
  }))
}

module.exports = {
  buildStreetLights,
  buildEnergyLogs,
  buildFaultReports,
  buildMotionEvents,
  buildAnalytics,
}
