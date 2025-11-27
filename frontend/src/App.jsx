import React from 'react'
import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage.jsx'
import UserProvider from './context/UserContext.jsx'
import Dashboard from './pages/Dashboard.jsx'
import { Toaster } from 'react-hot-toast'
import { Edit } from 'lucide-react'
import EditResume from './components/EditResume.jsx'

const App = () => {
  return (
    <div>
      <UserProvider>
        <Routes>
          <Route path='/' element={<LandingPage />} />
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/login' element={<LandingPage initialModal="login" />} />
          <Route path='/resume/:resumeId' element={<EditResume />} />
        </Routes>
        <Toaster
          toastOptions={{
            style: {
              fontSize: "13px",
            },
          }}
          position="top-right"
        />

      </UserProvider>
    </div>
  )
}

export default App