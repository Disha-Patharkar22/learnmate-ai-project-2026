import { Route, Routes } from 'react-router-dom'
import ComingSoonPage from './pages/ComingSoonPage'
import LandingPage from './pages/LandingPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<ComingSoonPage mode="login" />} />
      <Route path="/signup" element={<ComingSoonPage mode="signup" />} />
      <Route path="*" element={<LandingPage />} />
    </Routes>
  )
}

export default App
