import { useState } from 'react'
import Signup from './Signup'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import "@fortawesome/fontawesome-free/css/all.min.css";
import Dashboard from './Dashboard/Dashboard1';
import UserProvider from './context/userContext';
import LandingPage from './landingPage';
import { Toaster } from 'react-hot-toast';


function App() {
  return (
    <>
      <Router>
      <UserProvider>
        <Routes>
          {/* Signup has its own layout */}
          <Route path="/land" element={<LandingPage />} />
          <Route path="/" element={<Signup />} />
          {/* Dashboard has its own flex + sidebar layout */}
          <Route path="/dashboard/*" element={<Dashboard />} />
        </Routes>
      </UserProvider>
    </Router>
    <Toaster position="top-center" reverseOrder={false} />
    </>
  )
}

export default App
