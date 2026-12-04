const { buildWaterTanks, buildLeakageAlerts, buildSupplyStatuses } = require('../utils/waterDataGenerator')
const { buildStreetLights, buildMotionEvents, buildFaultReports } = require('../utils/streetLightingGenerator')
const logger = require('../utils/logger')

const randomBetween = (min, max) => Math.round(min + Math.random() * (max - min))
const randomChoice = (items) => items[Math.floor(Math.random() * items.length)]

const sendPeriodicWaterUpdates = (io) => {
  const update = () => {
    const tanks = buildWaterTanks().map((tank) => ({
      ...tank,
      currentLevel: Math.max(30, Math.min(100, tank.currentLevel + (Math.random() > 0.5 ? 1 : -2))),
    }))
    const alerts = buildLeakageAlerts().slice(0, 2)
    const supply = buildSupplyStatuses().map((item) => ({
      zone: item.zone,
      pressureBar: item.pressureBar,
      flowState: item.flowState,
      valveOpen: item.valveOpen,
    }))

    io.emit('water_update', { tanks, alerts, supply })
    if (Math.random() < 0.35) {
      io.emit('water_alert', {
        title: 'Leakage risk detected',
        description: `${alerts[0].zone} pipeline pressure anomaly detected`,
        severity: 'high',
        timestamp: new Date(),
      })
    }
  }

  setInterval(update, 10000)
}

const sendPeriodicStreetLightUpdates = (io) => {
  const update = () => {
    const lights = buildStreetLights().map((light) => {
      const status = randomChoice(['on', 'dimmed', 'off'])
      return {
        ...light,
        status,
        brightness: status === 'off' ? 0 : Math.max(40, Math.min(100, light.brightness + randomBetween(-12, 12))),
        lastMotionAt: new Date(Date.now() - randomBetween(0, 90) * 60 * 1000),
        lastUpdated: new Date(),
      }
    })

    const motionEvents = buildMotionEvents().slice(0, 3)
    const faultEvents = buildFaultReports().filter(() => Math.random() > 0.65).slice(0, 2)
    const summary = {
      totalLights: lights.length,
      active: lights.filter((light) => light.status === 'on').length,
      maintenance: faultEvents.length,
      energySaving: Math.min(60, Math.max(22, Math.round((lights.filter((light) => light.mode === 'auto').length / lights.length) * 100))),
      smartLights: lights.filter((light) => light.mode === 'auto').length,
    }

    io.emit('streetlight_update', { summary, lights })

    motionEvents.forEach((event) => {
      io.emit('streetlight_motion', event)
    })

    faultEvents.forEach((fault) => {
      io.emit('streetlight_fault', fault)
    })
  }

  setInterval(update, 12000)
}

const sendPeriodicFaceRecognitionUpdates = (io) => {
  const sampleCameras = [
    { id: 'CAM001', name: 'MG Road Junction' },
    { id: 'CAM002', name: 'City Center Plaza' },
    { id: 'CAM003', name: 'Airport Highway' },
    { id: 'CAM004', name: 'Whitefield Main Road' },
  ]

  const buildOverlay = () => {
    return sampleCameras.slice(0, 3).map((camera, index) => ({
      id: `O-${index + 1}`,
      label: index === 2 ? 'Unknown' : index === 0 ? 'Aditi Rao' : 'Rohan Mehta',
      confidence: index === 2 ? 0.78 : 0.96 + Math.random() * 0.03,
      x: 10 + index * 25,
      y: 16 + index * 18,
      width: 18 + index * 3,
      height: 24 + index * 3,
      status: index === 2 ? 'unknown' : 'recognized',
    }))
  }

  const update = () => {
    const camera = randomChoice(sampleCameras)
    const overlays = buildOverlay()
    const recognizedPersons = overlays.map((overlay) => ({
      id: overlay.id,
      name: overlay.label,
      role: overlay.label === 'Unknown' ? 'Unverified' : overlay.label === 'Aditi Rao' ? 'Security Officer' : 'City Official',
      lastSeen: new Date(Date.now() - randomBetween(1, 12) * 60 * 1000),
      confidence: overlay.confidence,
      status: overlay.status === 'unknown' ? 'Unknown' : 'Known',
    }))

    const unknownAlert = {
      id: `UA-${randomBetween(700, 799)}`,
      cameraId: camera.id,
      cameraName: camera.name,
      timestamp: new Date(),
      confidence: +(0.78 + Math.random() * 0.14).toFixed(2),
      description: 'Unknown individual detected in restricted perimeter',
    }

    const detectionHistory = [
      {
        id: `H-${randomBetween(9000, 9025)}`,
        timestamp: new Date(Date.now() - randomBetween(2, 12) * 60 * 1000),
        camera: camera.name,
        subject: recognizedPersons[0].name,
        type: recognizedPersons[0].status,
        confidence: recognizedPersons[0].confidence,
      },
      {
        id: `H-${randomBetween(9026, 9050)}`,
        timestamp: new Date(Date.now() - randomBetween(12, 26) * 60 * 1000),
        camera: camera.name,
        subject: recognizedPersons[1].name,
        type: recognizedPersons[1].status,
        confidence: recognizedPersons[1].confidence,
      },
      {
        id: `H-${randomBetween(9051, 9075)}`,
        timestamp: new Date(Date.now() - randomBetween(1, 4) * 60 * 1000),
        camera: camera.name,
        subject: recognizedPersons[2].name,
        type: recognizedPersons[2].status,
        confidence: recognizedPersons[2].confidence,
      },
    ]

    io.emit('face_recognition_update', {
      liveFeed: {
        cameraId: camera.id,
        cameraName: camera.name,
        streamStatus: 'active',
        fps: 29.8,
        quality: 'HD',
        detectionConfidence: 98.4,
        overlays,
      },
      recognizedPersons,
      unknownAlerts: [unknownAlert],
      detectionHistory,
      analytics: {
        activeCameras: sampleCameras.length,
        recognitionAccuracy: 98.4 + Math.random() * 1.2,
        unknownAlertCount: 1,
        lastUpdated: new Date(),
      },
    })

    if (Math.random() > 0.4) {
      io.emit('unknown_face_alert', unknownAlert)
    }
  }

  setInterval(update, 10000)
}

const sendPeriodicAIAnalyticsUpdates = (io) => {
  const alertTitles = [
    'Traffic surge predicted',
    'AQI threshold watch',
    'Crowd density rising',
    'Emergency risk window detected',
    'Energy optimization available',
  ]

  const update = () => {
    const traffic = randomBetween(38, 92)
    const aqi = randomBetween(82, 168)
    const emergencyRisk = +(Math.random() * 0.48 + 0.1).toFixed(2)

    io.to('analytics').emit('ai_prediction_update', {
      traffic,
      aqi,
      emergencies: randomBetween(1, 7),
      energy: +(3.2 + Math.random() * 1.8).toFixed(1),
      crowdDensity: randomBetween(34, 91),
      confidence: +(0.84 + Math.random() * 0.12).toFixed(2),
      emergencyRisk,
      timestamp: new Date(),
    })

    if (Math.random() > 0.45) {
      const title = randomChoice(alertTitles)
      io.to('analytics').emit('ai_alert', {
        id: `SA-${Date.now()}`,
        title,
        detail: `${title} based on live sensor fusion and predictive trend analysis.`,
        severity: emergencyRisk > 0.42 || traffic > 78 || aqi > 145 ? 'high' : 'medium',
        confidence: +(0.86 + Math.random() * 0.1).toFixed(2),
      })
    }
  }

  setInterval(update, 7000)
}

module.exports = (io) => {
  io.on('connection', (socket) => {
    logger.info(`Socket connected: ${socket.id}`)

    socket.on('join_room', (room) => {
      socket.join(room)
    })

    socket.on('leave_room', (room) => {
      socket.leave(room)
    })

    socket.on('disconnect', () => {
      logger.info(`Socket disconnected: ${socket.id}`)
    })
  })

  sendPeriodicWaterUpdates(io)
  sendPeriodicStreetLightUpdates(io)
  sendPeriodicFaceRecognitionUpdates(io)
  sendPeriodicAIAnalyticsUpdates(io)
}
