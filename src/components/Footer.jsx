import React from 'react'
import { Link } from 'react-router-dom'

const contact = {
  phone: '+91 00000 00000',
  email: 'hello@dailydelight.com',
  instagram: 'https://www.instagram.com/',
  address: 'Daily Delight Cafe'
}

export default function Footer(){
  return (
    <footer className="mt-16 border-t border-burgundy/10 bg-[radial-gradient(circle_at_top,_rgba(241,209,212,0.18),transparent_26%),_var(--bg)] py-12">
      <div className="container mx-auto grid gap-10 px-4 md:grid-cols-[1.1fr_0.8fr_1fr]">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-3 rounded-md border border-burgundy/20 bg-white/85 px-4 py-2 text-sm font-semibold text-burgundy shadow-sm">
            DAILY DELIGHT
          </div>
          <p className="max-w-sm text-sm leading-6 text-[#6a4850]">Handcrafted waffles, cheesecakes, brownies, boba chills, custom cakes, and cozy cafe moments.</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a href={contact.instagram} target="_blank" rel="noreferrer" className="rounded-md border border-burgundy/20 bg-white px-4 py-2 text-sm font-semibold text-burgundy transition hover:bg-rose-accent">Instagram</a>
            <Link to="/book" className="rounded-md bg-burgundy px-4 py-2 text-sm font-semibold text-warm-cream transition hover:bg-[#63191d]">Book Table</Link>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-burgundy">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm text-[#6a4850]">
            <li><Link to="/" className="transition hover:text-burgundy">Home</Link></li>
            <li><Link to="/about" className="transition hover:text-burgundy">About</Link></li>
            <li><Link to="/menu" className="transition hover:text-burgundy">Menu</Link></li>
            <li><Link to="/cake-studio" className="transition hover:text-burgundy">Cake Studio</Link></li>
            <li><Link to="/gallery" className="transition hover:text-burgundy">Gallery</Link></li>
            <li><Link to="/contact" className="transition hover:text-burgundy">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-burgundy">Contact</h4>
          <div className="mt-4 space-y-2 text-sm text-[#6a4850]">
            <p>{contact.address}</p>
            <p><a href={`tel:${contact.phone.replaceAll(' ', '')}`} className="transition hover:text-burgundy">{contact.phone}</a></p>
            <p><a href={`mailto:${contact.email}`} className="transition hover:text-burgundy">{contact.email}</a></p>
            <p><a href={contact.instagram} target="_blank" rel="noreferrer" className="transition hover:text-burgundy">Instagram profile</a></p>
          </div>
        </div>
      </div>
      <div className="mt-10 border-t border-burgundy/10 pt-6 text-center text-sm text-[#7a5158]">&copy; 2026 DAILY DELIGHT. Crafted for unforgettable sweet moments.</div>
    </footer>
  )
}
