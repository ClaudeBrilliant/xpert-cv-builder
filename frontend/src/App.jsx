import React from 'react'
import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage.jsx'
import UserProvider from './context/UserContext.jsx'
import Dashboard from './pages/Dashboard.jsx'

const App = () => {
  return (
    <div>
      <UserProvider>
        <Routes>
          <Route path='/' Component={LandingPage} />
          <Route path='/dashboard' Component={Dashboard} />
          <Route path='/login' element={<LandingPage initialModal="login" />} />
        </Routes>
      </UserProvider>
    </div>
  )
}

export default App