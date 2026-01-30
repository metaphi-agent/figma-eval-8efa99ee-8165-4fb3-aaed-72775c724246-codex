import { Navigate, Route, Routes } from 'react-router-dom'
import { lazy, Suspense } from 'react'

const HomePage = lazy(() => import('./pages/HomePage'))
const GroundTruthImagePage = lazy(() => import('./pages/GroundTruthImagePage'))

function PageFallback() {
  return (
    <div className="min-h-screen bg-white text-positivus-dark">
      <div className="mx-auto flex max-w-[1240px] items-center justify-center px-6 py-24">
        <div className="text-center">
          <div className="text-lg font-medium">Loading…</div>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/style"
          element={<GroundTruthImagePage title="Style" src="./assets/ground_truth/Style.png" />}
        />
        <Route
          path="/my-website"
          element={
            <GroundTruthImagePage
              title="My Website"
              src="./assets/ground_truth/My-Website.png"
            />
          }
        />
        <Route
          path="/feedback"
          element={
            <GroundTruthImagePage title="Feedback" src="./assets/ground_truth/Feedback.png" />
          }
        />
        <Route
          path="/celebration-sale"
          element={
            <GroundTruthImagePage
              title="Celebration Sale"
              src="./assets/ground_truth/Celebration-Sale.png"
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  )
}
