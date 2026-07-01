import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { UIProvider } from './context/UIContext'
import BottomNav from './components/BottomNav'

import HomePage from './pages/HomePage'
import TrainingListPage from './pages/TrainingListPage'
import TrainingDetailPage from './pages/TrainingDetailPage'
import MeasurementsPage from './pages/MeasurementsPage'
import MeasurementDetailPage from './pages/MeasurementDetailPage'
import AppointmentPage from './pages/AppointmentPage'
import ActivityPage from './pages/ActivityPage'
import ProfilePage from './pages/ProfilePage'
import MembershipsPage from './pages/MembershipsPage'

const pageVariants = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
}

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration: 0.25 }}
        className="h-full"
      >
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/training" element={<TrainingListPage />} />
          <Route path="/training/:programId" element={<TrainingDetailPage />} />
          <Route path="/measurements" element={<MeasurementsPage />} />
          <Route path="/measurements/appointment" element={<AppointmentPage />} />
          <Route path="/measurements/:measurementId" element={<MeasurementDetailPage />} />
          <Route path="/activity" element={<ActivityPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/memberships" element={<MembershipsPage />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

function App() {
  return (
    <div className="flex justify-center items-center min-h-[100dvh] bg-base sm:bg-gray-100">
      {/* Mobilde ekranı tam doldurur (w-full + 100dvh); sm+ masaüstünde telefon maketi. */}
      <div className="@container relative bg-base overflow-hidden w-full h-[100dvh] sm:w-[390px] sm:h-[844px] sm:max-h-[100vh] sm:rounded-[2.25rem] sm:shadow-2xl">
        <UIProvider>
          <div
            id="app-scroll"
            className="absolute inset-0 overflow-y-auto bg-base"
            style={{ paddingTop: 'env(safe-area-inset-top)' }}
          >
            <AnimatedRoutes />
          </div>
          <BottomNav />
        </UIProvider>
      </div>
    </div>
  )
}

export default App
