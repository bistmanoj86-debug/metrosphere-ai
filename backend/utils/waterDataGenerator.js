const zones = ['North District', 'Central Valley', 'South Harbor', 'East Ridge', 'West Plains']

const randomBetween = (min, max) => Math.round(min + Math.random() * (max - min))

const buildWaterTanks = () => zones.map((zone, index) => ({
  tankId: `T${String(index + 1).padStart(3, '0')}`,
  name: `${zone} Reservoir`,
  capacityLiters: 1800000 + index * 250000,
  currentLevel: randomBetween(48, 98),
  status: ['normal', 'warning', 'critical'][randomBetween(0, 2)] || 'normal',
  location: {
    zone,
    lat: 40.7 + index * 0.02,
    lng: -74.0 + index * 0.03,
  },
  sensors: [
    { sensorId: `S-${zone.replace(/\s+/g, '')}-1`, type: 'level', status: 'active' },
    { sensorId: `S-${zone.replace(/\s+/g, '')}-2`, type: 'pressure', status: 'active' },
  ],
  lastUpdated: new Date(),
}))

const buildLeakageAlerts = () => [
  {
    alertId: 'LKG-001',
    zone: 'Central Valley',
    location: { lat: 40.74, lng: -73.98, description: 'Main artery near Central Park' },
    severity: 'high',
    status: 'repairing',
    detectedAt: new Date(Date.now() - 1000 * 60 * 30),
    estimatedLossLitersPerHour: 1200,
    reportedBy: 'pressure-sensor',
  },
  {
    alertId: 'LKG-002',
    zone: 'South Harbor',
    location: { lat: 40.66, lng: -73.92, description: 'Valve cluster along Harbor Road' },
    severity: 'medium',
    status: 'scheduled',
    detectedAt: new Date(Date.now() - 1000 * 60 * 75),
    estimatedLossLitersPerHour: 650,
    reportedBy: 'flow-monitor',
  },
  {
    alertId: 'LKG-003',
    zone: 'East Ridge',
    location: { lat: 40.72, lng: -73.89, description: 'Distribution junction by Eastview Mall' },
    severity: 'low',
    status: 'open',
    detectedAt: new Date(Date.now() - 1000 * 60 * 15),
    estimatedLossLitersPerHour: 320,
    reportedBy: 'smart-meter',
  },
]

const buildWaterUsage = () => zones.map((zone) => ({
  zone,
  period: 'weekly',
  totalLiters: randomBetween(600000, 980000),
  residentialLiters: randomBetween(280000, 420000),
  commercialLiters: randomBetween(160000, 260000),
  industrialLiters: randomBetween(100000, 180000),
  peakHour: '18:00',
  trendPercentage: randomBetween(-8, 10),
}))

const buildSupplyStatuses = () => zones.map((zone) => ({
  zone,
  flowState: ['normal', 'restricted', 'maintenance'][randomBetween(0, 2)],
  pressureBar: Number((randomBetween(2, 5) + Math.random()).toFixed(1)),
  lastChecked: new Date(),
  valveOpen: Math.random() > 0.12,
  active: true,
}))

const buildAnalytics = () => {
  const periods = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  return periods.map((day) => ({
    day,
    consumption: randomBetween(86000, 132000),
    leakEvents: randomBetween(0, 3),
    supplyQuality: randomBetween(92, 99),
  }))
}

module.exports = {
  buildWaterTanks,
  buildLeakageAlerts,
  buildWaterUsage,
  buildSupplyStatuses,
  buildAnalytics,
}
