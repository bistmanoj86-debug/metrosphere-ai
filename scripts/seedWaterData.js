const connectDB = require('../backend/config/database')
const WaterTank = require('../backend/models/WaterTank')
const LeakageAlert = require('../backend/models/LeakageAlert')
const WaterUsage = require('../backend/models/WaterUsage')
const SupplyStatus = require('../backend/models/SupplyStatus')
const {
  buildWaterTanks,
  buildLeakageAlerts,
  buildWaterUsage,
  buildSupplyStatuses,
} = require('../backend/utils/waterDataGenerator')

const seed = async () => {
  try {
    await connectDB()

    await Promise.all([
      WaterTank.deleteMany({}),
      LeakageAlert.deleteMany({}),
      WaterUsage.deleteMany({}),
      SupplyStatus.deleteMany({}),
    ])

    await Promise.all([
      WaterTank.insertMany(buildWaterTanks()),
      LeakageAlert.insertMany(buildLeakageAlerts()),
      WaterUsage.insertMany(buildWaterUsage()),
      SupplyStatus.insertMany(buildSupplyStatuses()),
    ])

    console.log('✅ Water management seed data created successfully.')
    process.exit(0)
  } catch (error) {
    console.error('❌ Seed failed:', error)
    process.exit(1)
  }
}

seed()
