const connectDB = require('../backend/config/database')
const StreetLight = require('../backend/models/StreetLight')
const EnergyLog = require('../backend/models/EnergyLog')
const FaultReport = require('../backend/models/FaultReport')
const MotionEvent = require('../backend/models/MotionEvent')
const {
  buildStreetLights,
  buildEnergyLogs,
  buildFaultReports,
  buildMotionEvents,
} = require('../backend/utils/streetLightingGenerator')

const seed = async () => {
  try {
    await connectDB()

    await Promise.all([
      StreetLight.deleteMany({}),
      EnergyLog.deleteMany({}),
      FaultReport.deleteMany({}),
      MotionEvent.deleteMany({}),
    ])

    await Promise.all([
      StreetLight.insertMany(buildStreetLights()),
      EnergyLog.insertMany(buildEnergyLogs()),
      FaultReport.insertMany(buildFaultReports()),
      MotionEvent.insertMany(buildMotionEvents()),
    ])

    console.log('✅ Street lighting seed data created successfully.')
    process.exit(0)
  } catch (error) {
    console.error('❌ Seed failed:', error)
    process.exit(1)
  }
}

seed()
