import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Login from './pages/Login'
import ChildProfiles from './pages/ChildProfiles'
import GameHub from './pages/GameHub'
import NumberGame from './pages/games/NumberGame'
import ShapeGame from './pages/games/ShapeGame'
import ColorGame from './pages/games/ColorGame'
import ParentDashboard from './pages/ParentDashboard'

function ProtectedRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/" replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/profiles" element={<ProtectedRoute><ChildProfiles /></ProtectedRoute>} />
        <Route path="/hub" element={<ProtectedRoute><GameHub /></ProtectedRoute>} />
        <Route path="/game/numbers" element={<ProtectedRoute><NumberGame /></ProtectedRoute>} />
        <Route path="/game/shapes" element={<ProtectedRoute><ShapeGame /></ProtectedRoute>} />
        <Route path="/game/colors" element={<ProtectedRoute><ColorGame /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><ParentDashboard /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  )
}
