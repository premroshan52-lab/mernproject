import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import DashBoard from './pages/DashBoard'
import Login from './pages/Login'
import Register from './pages/Register'
import About from './components/About'
import Student from './components/Student'
import Setting from './components/Setting'
import Crash from './pages/Crash'
import ProtectedRoute from './components/ProtectedRoute'
import { Route, Routes, Navigate } from 'react-router-dom'
import './App.css'

function App() {
  return (
    <>
      <Navbar />

      <div className="flex min-h-screen bg-gray-100">

        <Sidebar />

        <main className="flex-1 p-6 text-black">

          <Routes>

            <Route path="/" element={<Navigate to="/login" replace />} />

            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />

            <Route path="/dashboard" element={
              <ProtectedRoute>
                <DashBoard />
              </ProtectedRoute>
            } />

            <Route path="/students" element={
              <ProtectedRoute>
                <Student />
              </ProtectedRoute>
            } />

            <Route path="/about" element={<About />} />

            <Route path="/settings" element={
              <ProtectedRoute>
                <Setting />
              </ProtectedRoute>
            } />

            <Route path="/crash" element={
              <ProtectedRoute>
                <Crash />
              </ProtectedRoute>
            } />

          </Routes>

        </main>

      </div>

      <Footer />
    </>
  )
}

export default App