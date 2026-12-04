const mongoose = require('mongoose')

const flexibleSchema = new mongoose.Schema({}, {
  strict: false,
  timestamps: true,
})

const Prediction = mongoose.model('Prediction', flexibleSchema, 'predictions')
const AIAnalytics = mongoose.model('AIAnalytics', flexibleSchema, 'ai_analytics')
const TrafficForecast = mongoose.model('TrafficForecast', flexibleSchema, 'traffic_forecasts')
const PollutionForecast = mongoose.model('PollutionForecast', flexibleSchema, 'pollution_forecasts')
const EmergencyPrediction = mongoose.model('EmergencyPrediction', flexibleSchema, 'emergency_predictions')

module.exports = {
  Prediction,
  AIAnalytics,
  TrafficForecast,
  PollutionForecast,
  EmergencyPrediction,
}
