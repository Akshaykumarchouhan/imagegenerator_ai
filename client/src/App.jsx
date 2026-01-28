import React, { useContext, useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify';

import Home from './pages/Home'
import Result from './pages/Result'
import GenerationResult from './pages/GenerationResult'
import BuyCredit from './pages/BuyCredit'
import Gallery from './pages/Gallery'
import Dashboard from './pages/Dashboard'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Login from './components/Login'
import { AppContext } from './context/AppContext'
import Features from './pages/Features';

const App = () => {
  const { showLogin, isAuthenticated } = useContext(AppContext);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      {showLogin && <Login />}
      <div className='px-4 sm:px-10 md:px-14 lg:px-28 min-h-screen bg-slate-950 text-white overflow-hidden relative'>
        <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-500/20 blur-[120px] animate-float" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-500/10 blur-[120px] animate-float" style={{ animationDelay: '-3s' }} />
        </div>

        <div className="relative z-10">
          <ToastContainer position='bottom-right' />
          <Navbar />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/dashboard' element={isAuthenticated ? <Dashboard /> : <Navigate to="/" replace />} />
            <Route path='/result' element={<Result />} />
            <Route path='/result/:id' element={isAuthenticated ? <GenerationResult /> : <Navigate to="/" replace />} />
            <Route path='/buy' element={<BuyCredit />} />
            <Route path='/gallery' element={<Gallery />} />
            <Route path='/features' element={<Features />} />
          </Routes>
          <Footer />
        </div>
      </div>
    </>
  )
}

export default App
