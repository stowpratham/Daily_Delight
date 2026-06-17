import React, {useMemo, useState} from 'react'
import {
  clearAdminSession,
  getAdminSession,
  getBookings,
  saveAdminSession,
  updateBookingStatus
} from '../data/bookingStore'

const ADMIN_PIN = 'daily123'
const statusOptions = ['Pending', 'Confirmed', 'Seated', 'Completed', 'Rejected', 'Cancelled']

export default function AdminDashboard(){
  const [admin, setAdmin] = useState(getAdminSession())
  const [pin, setPin] = useState('')
  const [bookings, setBookings] = useState(getBookings())
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().slice(0, 10))
  const [error, setError] = useState('')

  const availability = []

  function login(e){
    e.preventDefault()
    if (pin !== ADMIN_PIN) {
      setError('Wrong admin PIN. Demo PIN is daily123.')
      return
    }

    const session = {name: 'Daily Delight Admin'}
    saveAdminSession(session)
    setAdmin(session)
  }

  function logout(){
    clearAdminSession()
    setAdmin(null)
    setPin('')
  }

  function changeStatus(id, status){
    setBookings(updateBookingStatus(id, status))
  }

  if (!admin) {
    return (
      <main className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-xl rounded-lg border border-burgundy/10 bg-white/90 p-8 shadow-soft">
          <p className="text-sm uppercase tracking-[0.3em] text-[#8c5b65]">Owner Login</p>
          <h1 className="mt-4 text-4xl font-semibold text-burgundy">Manage table bookings.</h1>
          <p className="mt-4 text-sm leading-7 text-[#6a4850]">Use the admin PIN to view reservations, change booking statuses, and see table availability.</p>
          <form onSubmit={login} className="mt-8 grid gap-4">
            <input required type="password" placeholder="Admin PIN" value={pin} onChange={(e)=>setPin(e.target.value)} className="rounded-lg border border-burgundy/20 bg-warm-cream/80 px-5 py-4 text-sm outline-none focus:border-burgundy focus:ring-2 focus:ring-rose-accent/30" />
            {error && <p className="text-sm font-semibold text-burgundy">{error}</p>}
            <button type="submit" className="rounded-md bg-burgundy px-8 py-4 text-sm font-semibold text-warm-cream transition hover:bg-[#63191d]">Login as Owner</button>
          </form>
        </div>
      </main>
    )
  }

  return (
    <main className="container mx-auto px-4 py-16">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-[#8c5b65]">Owner Dashboard</p>
          <h1 className="mt-4 text-4xl font-semibold text-burgundy">Bookings and availability</h1>
          <p className="mt-3 text-sm leading-7 text-[#6a4850]">Bookings saved in this browser appear here instantly.</p>
        </div>
        <button onClick={logout} className="w-fit rounded-md border border-burgundy/20 bg-white px-5 py-3 text-sm font-semibold text-burgundy transition hover:bg-rose-accent/90">Logout</button>
      </div>

      <section className="mt-10 rounded-lg border border-burgundy/10 bg-white/85 p-6 shadow-soft">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-burgundy">Table availability</h2>
            <p className="mt-2 text-sm text-[#6a4850]">Select a date to see free tables by time slot.</p>
          </div>
          <input type="date" value={selectedDate} onChange={(e)=>setSelectedDate(e.target.value)} className="rounded-lg border border-burgundy/20 bg-warm-cream/80 px-5 py-3 text-sm outline-none focus:border-burgundy focus:ring-2 focus:ring-rose-accent/30" />
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {availability.map((slot) => (
            <div key={slot.time} className="rounded-lg border border-burgundy/10 bg-warm-cream/70 p-4">
              <p className="text-sm font-semibold text-burgundy">{slot.time}</p>
              <p className="mt-2 text-2xl font-bold text-burgundy">{slot.availableCount}/8</p>
              <p className="text-xs uppercase tracking-[0.18em] text-[#8c5b65]">tables free</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-burgundy">All bookings</h2>
        <div className="mt-6 grid gap-5">
          {bookings.length === 0 ? (
            <div className="rounded-lg border border-burgundy/10 bg-white/85 p-8 text-[#6a4850] shadow-soft">No bookings yet.</div>
          ) : bookings.map((booking) => (
            <article key={booking.id} className="rounded-lg border border-burgundy/10 bg-white/90 p-6 shadow-soft">
              <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-start">
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-[#8c5b65]">{booking.id}</p>
                  <h3 className="mt-2 text-2xl font-semibold text-burgundy">{booking.name}</h3>
                  <div className="mt-3 grid gap-2 text-sm text-[#6a4850] sm:grid-cols-2">
                    <p>Phone: {booking.phone}</p>
                    <p>Date: {booking.date}</p>
                    <p>Time: {booking.time}</p>
                    <p>Guests: {booking.guests}</p>
                    <p>Table: {booking.tableLabel}</p>
                    <p>Status: {booking.status}</p>
                  </div>
                  {booking.requests && <p className="mt-4 text-sm leading-7 text-[#6a4850]">Request: {booking.requests}</p>}
                </div>
                <select value={booking.status} onChange={(e)=>changeStatus(booking.id, e.target.value)} className="rounded-lg border border-burgundy/20 bg-warm-cream/80 px-5 py-3 text-sm font-semibold text-burgundy outline-none focus:border-burgundy focus:ring-2 focus:ring-rose-accent/30">
                  {statusOptions.map((status) => <option key={status}>{status}</option>)}
                </select>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
