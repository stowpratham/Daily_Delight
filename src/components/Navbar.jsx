import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import MobileMenu from './MobileMenu'

export default function Navbar(){
  return (
    <header className="sticky top-0 z-50 border-b border-burgundy/10 bg-white/85 shadow-sm backdrop-blur-xl">
      <div className="container mx-auto flex items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="flex items-center gap-3">
          <img src="/images/logo/DD_Logo.jpeg" alt="Daily Delight" className="h-14 w-14 rounded-full border-2 border-white object-cover shadow-md" />
          <span className="hidden text-sm font-extrabold uppercase tracking-[0.22em] text-burgundy sm:inline">Daily Delight</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-[#5d4146] md:flex">
          <NavLink to="/" end className={({isActive})=> isActive ? 'text-burgundy' : 'transition hover:text-burgundy'}>Home</NavLink>
          <NavLink to="/about" className={({isActive})=> isActive ? 'text-burgundy' : 'transition hover:text-burgundy'}>About</NavLink>
          <NavLink to="/menu" className={({isActive})=> isActive ? 'text-burgundy' : 'transition hover:text-burgundy'}>Menu</NavLink>
          <NavLink to="/cake-studio" className={({isActive})=> isActive ? 'text-burgundy' : 'transition hover:text-burgundy'}>Cake Studio</NavLink>
          <NavLink to="/gallery" className={({isActive})=> isActive ? 'text-burgundy' : 'transition hover:text-burgundy'}>Gallery</NavLink>
          <NavLink to="/book" className={({isActive})=> isActive ? 'text-burgundy' : 'transition hover:text-burgundy'}>Book a Table</NavLink>
          <NavLink to="/customer" className={({isActive})=> isActive ? 'text-burgundy' : 'transition hover:text-burgundy'}>Customer</NavLink>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link to="/admin" className="rounded-md border border-burgundy/20 bg-white px-5 py-2 text-sm font-semibold text-burgundy transition hover:bg-rose-accent/90">Owner</Link>
          <Link to="/contact" className="rounded-md border border-burgundy bg-rose-accent/90 px-5 py-2 text-sm font-semibold text-burgundy transition hover:bg-rose-accent">Contact</Link>
        </div>

        <div className="md:hidden">
          <MobileMenu />
        </div>
      </div>
    </header>
  )
}
