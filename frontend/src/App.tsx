import { Routes, Route, Navigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Suspense, lazy } from "react";

import { useAuthStore } from "@/context/AuthContext";
import { SocketProvider } from "@/context/SocketContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { NotificationProvider } from "@/context/NotificationContext";

import { LoadingScreen } from "@/components/LoadingScreen";
import ProtectedRoute from "@/components/ProtectedRoute";

import { MainLayout } from "@/layouts/MainLayout";
import { AuthLayout } from "@/layouts/AuthLayout";

/* DIRECT IMPORTS */

import Security from "./pages/Security";
import LiveMapGIS from "./pages/LiveMapGIS";
import TrafficPredictions from "./pages/TrafficPredictions";
import TrafficZones from "./pages/TrafficZones";
import AlertsCenter from "./pages/AlertsCenter";
import SmartNotifications from "./pages/SmartNotifications";
import TrafficOptimization from "./pages/TrafficOptimization";
import EmergencyBus from "./pages/EmergencyBus";
import MetroPriority from "./pages/MetroPriority";
import AIScanCenter from "./pages/AIScanCenter";
import EmergencyRoute from "./pages/EmergencyRoute";
import SmartSignals from "./pages/SmartSignals";
import DronePatrol from "./pages/DronePatrol";
import TrafficLockdown from "./pages/TrafficLockdown";
import PublicAlert from "./pages/PublicAlert";
import CrowdAnalysis from "./pages/CrowdAnalysis";
import PowerAnalytics from './pages/PowerAnalytics'
import EnergyAI from './pages/EnergyAI'
import GridAlerts from './pages/GridAlerts'
import RenewableEnergy from './pages/RenewableEnergy'
import SmartBattery from './pages/SmartBattery'
import LiveGridMap from './pages/LiveGridMap'
import NightMode from "./pages/NightMode";
import EcoMode from "./pages/EcoMode";
import EmergencyBrightness from "./pages/EmergencyBrightness";
import Sensors from "./pages/Sensors";
import Cameras from "./pages/Cameras";
import SmartPoles from "./pages/SmartPoles";
import Batteries from "./pages/Batteries";
import SolarLights from "./pages/SolarLights";
import SmartDimming from "./pages/SmartDimming";
import AIOptimize from "./pages/AIOptimize";
import AutoRepair from "./pages/AutoRepair";
import ReduceConsumption from "./pages/ReduceConsumption";
import AIWaterOptimize from "./pages/AIWaterOptimize";

import EmergencyWater from "./pages/EmergencyWater";

import AutoDistribution from "./pages/AutoDistribution";
import LiveCamera from "./pages/LiveCamera";
import DispatchUnit from "./pages/DispatchUnit";
import Ambulance from "./pages/Ambulance";
import FireTeam from "./pages/FireTeam";
import PoliceBackup from "./pages/PoliceBackup";
import Lockdown from "./pages/Lockdown";
import HospitalNetwork from "./pages/HospitalNetwork";
import PublicAlerts from "./pages/PublicAlerts";
import PressureStabilize from "./pages/PressureStabilize";
import Vehicles from "./pages/Vehicles";
import Congestion from "./pages/Congestion";
import Incidents from "./pages/Incidents";
import ResponseTime from "./pages/ResponseTime";
import AIHealth from "./pages/AIHealth";
import Network from "./pages/Network";
import SecurityAI from "./pages/SecurityAI";
import FaceRecognition from "./pages/FaceRecognition";
import FaceRecognitionCamera from "./pages/FaceRecognitionCamera";
import TrafficAnalytics from "./pages/TrafficAnalytics";
import VoiceAI from "./pages/VoiceAI";
const WeatherAI = lazy(() => import("@/pages/WeatherAI"));
const RouteOptimization = lazy(() => import("@/pages/RouteOptimization"));
import SignalControl from "./pages/SignalControl";
import AQIAnalysis from "./pages/AQIAnalysis";
import AQIAnalytics from "./pages/AQIAnalytics";
import AQIHeatmap from "./pages/AQIHeatmap";
import GasDetection from "./pages/GasDetection";
import PollutionHeatmap from "./pages/PollutionHeatmap";
import DroneMonitoring from "./pages/DroneMonitoring";
import FactoryEmission from "./pages/FactoryEmission";
import FloodZones from "./pages/FloodZones";

import CurrentAQI from "./pages/CurrentAQI";
import PM25 from "./pages/PM25";
import PM10 from "./pages/PM10";
import CO2Emission from "./pages/CO2Emission";
import Temperature from "./pages/Temperature";
import Humidity from "./pages/Humidity";
import WindSpeed from "./pages/WindSpeed";
import NoisePollution from "./pages/NoisePollution";
import WaterPollution from "./pages/WaterPollution";
import AIRiskScore from "./pages/AIRiskScore";
import SensorHealth from "./pages/SensorHealth";
import CarbonFootprint from "./pages/CarbonFootprint";

import CarbonAnalytics from "./pages/CarbonAnalytics";

import AirScanDrone from "./pages/AirScanDrone";
import ThermalDrone from "./pages/ThermalDrone";
import GasDetectionDrone from "./pages/GasDetectionDrone";
import SmokeDetectionDrone from "./pages/SmokeDetectionDrone";
import FloodScanDrone from "./pages/FloodScanDrone";
import ForestFireDrone from "./pages/ForestFireDrone";

import AirPurifier from "./pages/AirPurifier";
import DroneScan from "./pages/DroneScan";
import IndustrialZone from "./pages/IndustrialZone";
import GreenMode from "./pages/GreenMode";
import PublicWarning from "./pages/PublicWarning";
import RainFlush from "./pages/RainFlush";
import InspectionTeam from "./pages/InspectionTeam";
import EnvironmentalReport from "./pages/EnvironmentalReport";
import SmartVentilation from "./pages/SmartVentilation";

/* LAZY PAGES */

const Login = lazy(() => import("@/pages/Auth/Login"));
const Register = lazy(() => import("@/pages/Auth/Register"));

const Dashboard = lazy(() => import("@/pages/Dashboard"));
const TrafficManagement = lazy(() => import("@/pages/TrafficManagement"));
const LiveMap = lazy(() => import("@/pages/LiveMap"));
const AIAnalytics = lazy(() => import("@/pages/AIAnalytics"));
const EmergencyManagement = lazy(() => import("@/pages/EmergencyManagement"));
const PollutionMonitoring = lazy(() => import("@/pages/PollutionMonitoring"));
const CCTVAnalytics = lazy(() => import("@/pages/CCTVAnalytics"));
const SmartTransport = lazy(() => import("@/pages/SmartTransport"));
const EnergyManagement = lazy(() => import("@/pages/EnergyManagement"));
const StreetLightingManagement = lazy(() => import("@/pages/StreetLightingManagement"));
const WaterManagement = lazy(() => import("@/pages/WaterManagementDashboard"));
const WasteManagement = lazy(() => import("@/pages/WasteManagement"));
const SmartParking = lazy(() => import("@/pages/SmartParking"));
const DroneSurveillance = lazy(() => import("@/pages/DroneSurveillance"));
const DigitalTwin = lazy(() => import("@/pages/DigitalTwin"));
const CitizenPortal = lazy(() => import("@/pages/CitizenPortal"));
const AdminPanel = lazy(() => import("@/pages/AdminPanel"));
const AICommandCenter = lazy(() => import("@/pages/AICommandCenter"));

const Settings = lazy(() => import("@/pages/Settings"));
const Profile = lazy(() => import("@/pages/Profile"));

const NotFound = lazy(() => import("@/pages/NotFound"));

function App() {

  const { isAuthenticated } = useAuthStore();

  return (

    <ThemeProvider>

      <NotificationProvider>

        <SocketProvider>

          <AnimatePresence mode="wait">

            <Suspense fallback={<LoadingScreen />}>

              <Routes>

                {/* AUTH ROUTES */}

                <Route element={<AuthLayout />}>

                  <Route
                    path="/login"
                    element={
                      isAuthenticated
                        ? <Navigate to="/dashboard" replace />
                        : <Login />
                    }
                  />

                  <Route
                    path="/register"
                    element={
                      isAuthenticated
                        ? <Navigate to="/dashboard" replace />
                        : <Register />
                    }
                  />

                </Route>

                {/* MAIN PROTECTED ROUTES */}

                <Route
                  element={
                    <ProtectedRoute>
                      <MainLayout />
                    </ProtectedRoute>
                  }
                >

                  {/* DEFAULT */}

                  <Route
                    path="/"
                    element={<Navigate to="/dashboard" replace />}
                  />

                  {/* MAIN DASHBOARD */}

                  <Route
                    path="/dashboard"
                    element={<Dashboard />}
                  />

                  {/* CORE MODULES */}

                  <Route
                    path="/traffic"
                    element={<TrafficManagement />}
                  />

                  <Route
                    path="/map"
                    element={<LiveMap />}
                  />

                  <Route
                    path="/analytics"
                    element={<AIAnalytics />}
                  />

                  <Route
                    path="/emergency"
                    element={<EmergencyManagement />}
                  />

                  <Route
                    path="/pollution"
                    element={<PollutionMonitoring />}
                  />

                  <Route
                    path="/cctv"
                    element={<CCTVAnalytics />}
                  />

                  <Route
                    path="/transport"
                    element={<SmartTransport />}
                  />

                  <Route
                    path="/energy"
                    element={<EnergyManagement />}
                  />

                  <Route
                    path="/street-lighting"
                    element={<StreetLightingManagement />}
                  />

                  <Route
                    path="/water"
                    element={<WaterManagement />}
                  />

                  <Route
                    path="/waste"
                    element={<WasteManagement />}
                  />

                  <Route
                    path="/parking"
                    element={<SmartParking />}
                  />

                  <Route
                    path="/drones"
                    element={<DroneSurveillance />}
                  />

                  <Route
                    path="/digital-twin"
                    element={<DigitalTwin />}
                  />

                  <Route
                    path="/citizen"
                    element={<CitizenPortal />}
                  />

                  <Route
                    path="/command-center"
                    element={<AICommandCenter />}
                  />

                  <Route
                    path="/admin"
                    element={<AdminPanel />}
                  />

                  {/* USER */}

                  <Route
                    path="/settings"
                    element={<Settings />}
                  />

                  <Route
                    path="/profile"
                    element={<Profile />}
                  />

                  {/* SECURITY */}

                  <Route
                    path="/security"
                    element={<Security />}
                  />

                  {/* SMART TRANSPORT EXTRA */}

                  <Route
                    path="/notifications"
                    element={<SmartNotifications />}
                  />

                  <Route
                    path="/traffic-optimization"
                    element={<TrafficOptimization />}
                  />

                  <Route
                    path="/emergency-bus"
                    element={<EmergencyBus />}
                  />

                  <Route
                    path="/metro-priority"
                    element={<MetroPriority />}
                  />

                  <Route
                    path="/ai-scan"
                    element={<AIScanCenter />}
                  />

                  <Route
                    path="/emergency-route"
                    element={<EmergencyRoute />}
                  />

                  <Route
                    path="/smart-signals"
                    element={<SmartSignals />}
                  />

                  <Route
                    path="/drone-patrol"
                    element={<DronePatrol />}
                  />

                  <Route
                    path="/traffic-lockdown"
                    element={<TrafficLockdown />}
                  />

                  <Route
                    path="/public-alert"
                    element={<PublicAlert />}
                  />

                  <Route
                    path="/crowd-analysis"
                    element={<CrowdAnalysis />}
                  />

                  {/* LIVE MAP */}

                  <Route
                    path="/live-map"
                    element={<LiveMapGIS />}
                  />

                  <Route
                    path="/traffic-predictions"
                    element={<TrafficPredictions />}
                  />

                  <Route
                    path="/traffic-zones"
                    element={<TrafficZones />}
                  />

                  <Route
                    path="/alerts"
                    element={<AlertsCenter />}
                  />

                  <Route
                    path="/ai-command"
                    element={<AICommandCenter />}
                  />
                  <Route path="/power-analytics" element={<PowerAnalytics />} />

                  <Route path="/aqi-analysis" element={<AQIAnalysis />} />
                  <Route path="/aqi-analytics" element={<AQIAnalytics />} />
                  <Route path="/aqi-heatmap" element={<AQIHeatmap />} />
<Route path="/gas-detection" element={<GasDetection />} />
                  <Route path="/pollution-heatmap" element={<PollutionHeatmap />} />
<Route path="/drone-monitoring" element={<DroneMonitoring />} />
<Route path="/drone-network" element={<DroneMonitoring />} />
<Route path="/factory-emission" element={<FactoryEmission />} />
<Route path="/flood-zones" element={<FloodZones />} />

<Route path="/current-aqi" element={<CurrentAQI />} />
<Route path="/pm25" element={<PM25 />} />
<Route path="/pm10" element={<PM10 />} />
<Route path="/co2-emission" element={<CO2Emission />} />
<Route path="/temperature" element={<Temperature />} />
<Route path="/humidity" element={<Humidity />} />
<Route path="/wind-speed" element={<WindSpeed />} />
<Route path="/noise-pollution" element={<NoisePollution />} />
<Route path="/water-pollution" element={<WaterPollution />} />
<Route path="/ai-risk-score" element={<AIRiskScore />} />
<Route path="/sensor-health" element={<SensorHealth />} />
<Route path="/carbon-footprint" element={<CarbonFootprint />} />

<Route path="/carbon-analytics" element={<CarbonAnalytics />} />

<Route path="/air-scan-drone" element={<AirScanDrone />} />
<Route path="/thermal-drone" element={<ThermalDrone />} />
<Route path="/gas-detection-drone" element={<GasDetectionDrone />} />
<Route path="/smoke-detection-drone" element={<SmokeDetectionDrone />} />
<Route path="/flood-scan-drone" element={<FloodScanDrone />} />
<Route path="/forest-fire-drone" element={<ForestFireDrone />} />

<Route path="/air-purifier" element={<AirPurifier />} />
<Route path="/drone-scan" element={<DroneScan />} />
<Route path="/industrial-zone" element={<IndustrialZone />} />
<Route path="/green-mode" element={<GreenMode />} />
<Route path="/public-warning" element={<PublicWarning />} />
<Route path="/rain-flush" element={<RainFlush />} />
<Route path="/inspection-team" element={<InspectionTeam />} />
<Route path="/environment-report" element={<EnvironmentalReport />} />
<Route path="/smart-ventilation" element={<SmartVentilation />} />

<Route path="/energy-ai" element={<EnergyAI />} />

<Route path="/grid-alerts" element={<GridAlerts />} />

<Route path="/renewable-energy" element={<RenewableEnergy />} />

<Route path="/smart-battery" element={<SmartBattery />} />

<Route path="/live-grid-map" element={<LiveGridMap />} />

<Route path="/ai-scan-center" element={<AIScanCenter />} />

<Route path="/night-mode" element={<NightMode />} />
<Route path="/eco-mode" element={<EcoMode />} />
<Route path="/emergency-brightness" element={<EmergencyBrightness />} />

<Route path="/live-camera" element={<LiveCamera />} />
<Route path="/dispatch-unit" element={<DispatchUnit />} />
<Route path="/ambulance" element={<Ambulance />} />
<Route path="/fire-team" element={<FireTeam />} />
<Route path="/police-backup" element={<PoliceBackup />} />
<Route path="/lockdown" element={<Lockdown />} />
<Route path="/hospital-network" element={<HospitalNetwork />} />
<Route path="/public-alerts" element={<PublicAlerts />} />

<Route path="/vehicles" element={<Vehicles />} />
<Route path="/congestion" element={<Congestion />} />
<Route path="/incidents" element={<Incidents />} />
<Route path="/response-time" element={<ResponseTime />} />
<Route path="/ai-health" element={<AIHealth />} />
<Route path="/network" element={<Network />} />
<Route path="/security-ai" element={<SecurityAI />} />
<Route path="/face-recognition" element={<FaceRecognition />} />
<Route path="/face-recognition-camera" element={<FaceRecognitionCamera />} />
<Route path="/traffic-analytics" element={<TrafficAnalytics />} />
<Route path="/voice-ai" element={<VoiceAI />} />
<Route path="/weather" element={<WeatherAI />} />
<Route path="/weather-ai" element={<WeatherAI />} />
<Route path="/heatmap" element={<AQIHeatmap />} />
<Route path="/route-optimization" element={<RouteOptimization />} />
<Route path="/drone-surveillance" element={<DroneSurveillance />} />
<Route path="/smart-parking" element={<SmartParking />} />
<Route path="/signal-control" element={<SignalControl />} />

<Route path="/sensors" element={<Sensors />} />
<Route path="/cameras" element={<Cameras />} />
<Route path="/smart-poles" element={<SmartPoles />} />
<Route path="/batteries" element={<Batteries />} />
<Route path="/solar-lights" element={<SolarLights />} />
<Route path="/smart-dimming" element={<SmartDimming />} />
<Route path="/ai-optimize" element={<AIOptimize />} />
<Route path="/auto-repair" element={<AutoRepair />} />
<Route path="/reduce-consumption" element={<ReduceConsumption />} />
<Route
  path="/ai-water-optimize"
  element={<AIWaterOptimize />}
/>

<Route
  path="/emergency-water"
  element={<EmergencyWater />}
/>

<Route
  path="/auto-distribution"
  element={<AutoDistribution />}
/>

<Route
  path="/pressure-stabilize"
  element={<PressureStabilize />}
/>

                  <Route
                    path="*"
                    element={<NotFound />}
                  />

                </Route>

              </Routes>

            </Suspense>

          </AnimatePresence>

        </SocketProvider>

      </NotificationProvider>

    </ThemeProvider>

  );
}

export default App;
