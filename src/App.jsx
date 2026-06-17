import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Menu from './pages/Menu'
import CakeStudio from './pages/CakeStudio'
import BookTable from './pages/BookTable'
import Gallery from './pages/Gallery'
import Team from './pages/Team'
import Contact from './pages/Contact'
import CustomerPortal from './pages/CustomerPortal'
import AdminDashboard from './pages/AdminDashboard'

export default function App(){
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/menu" element={<Menu/>} />
          <Route path="/cake-studio" element={<CakeStudio/>} />
          <Route path="/book" element={<BookTable/>} />
          <Route path="/gallery" element={<Gallery/>} />
          <Route path="/team" element={<Team/>} />
          <Route path="/contact" element={<Contact/>} />
          <Route path="/customer" element={<CustomerPortal/>} />
          <Route path="/admin" element={<AdminDashboard/>} />
        </Routes>
      </div>
      <Footer />
    </div>
  )
}
