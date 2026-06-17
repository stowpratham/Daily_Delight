import React, {useEffect, useState} from 'react'
import { Link } from 'react-router-dom'
import { createBooking, getAvailability, getConfig, getCustomerSession, loginCustomer, saveCustomerSession } from '../data/bookingStore'

export default function BookTable(){
  const existingCustomer = getCustomerSession()
  const [customer, setCustomer] = useState(existingCustomer)
  const [loginForm, setLoginForm] = useState({name: existingCustomer?.name || '', phone: existingCustomer?.phone || ''})
  const [form, setForm] = useState({guests:2, date:'', time:'', requests:''})
  const [result, setResult] = useState(null)
  const [availableTables, setAvailableTables] = useState([])
  const [timeSlots, setTimeSlots] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    getConfig()
      .then((data) => setTimeSlots(data.timeSlots || []))
      .catch((err) => setError(err.message))
  }, [])

  useEffect(() => {
    getAvailability(form)
      .then((data) => setAvailableTables(data.availableTables || []))
      .catch((err) => setError(err.message))
  }, [form.date, form.time, form.guests])

  async function login(e){
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const data = await loginCustomer({name: loginForm.name.trim(), phone: loginForm.phone.trim()})
      saveCustomerSession(data.customer)
      setCustomer(data.customer)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function submit(e){
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await createBooking({
        name: customer.name,
        phone: customer.phone,
        guests: Number(form.guests),
        date: form.date,
        time: form.time,
        requests: form.requests.trim(),
      })

      setResult(response.booking)
      setForm({guests:2, date:'', time:'', requests:''})
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="container mx-auto px-4 py-16">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.3em] text-[#8c5b65]">Book a Table</p>
          <h1 className="text-4xl font-semibold text-burgundy">Reserve a cozy experience with us.</h1>
          <p className="max-w-2xl text-base leading-8 text-[#6a4850]">Login as a customer, choose a date and time, and the backend will assign the first available table that fits your group.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="glass-panel rounded-lg border border-white/70 p-6 shadow-soft">
              <h3 className="text-xl font-semibold text-burgundy">Database saved</h3>
              <p className="mt-3 text-sm leading-7 text-[#6a4850]">Every booking is stored in the backend database file for owner tracking.</p>
            </div>
            <div className="glass-panel rounded-lg border border-white/70 p-6 shadow-soft">
              <h3 className="text-xl font-semibold text-burgundy">Live availability</h3>
              <p className="mt-3 text-sm leading-7 text-[#6a4850]">Booked tables are blocked for the selected date and time.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/customer" className="rounded-md border border-burgundy/20 bg-white px-5 py-3 text-sm font-semibold text-burgundy transition hover:bg-rose-accent/90">Customer Portal</Link>
            <Link to="/admin" className="rounded-md border border-burgundy/20 bg-white px-5 py-3 text-sm font-semibold text-burgundy transition hover:bg-rose-accent/90">Owner Login</Link>
          </div>
        </div>

        <div className="glass-card rounded-lg border border-white/70 p-8 shadow-soft">
          {!customer ? (
            <>
              <h2 className="text-2xl font-semibold text-burgundy">Customer login</h2>
              <p className="mt-3 text-sm leading-7 text-[#6a4850]">Enter your name and phone number before booking. This also lets you check your status later.</p>
              <form onSubmit={login} className="mt-8 grid gap-4">
                <input required placeholder="Name" value={loginForm.name} onChange={(e)=>setLoginForm({...loginForm,name:e.target.value})} className="rounded-lg border border-burgundy/20 bg-warm-cream/80 px-5 py-4 text-sm outline-none focus:border-burgundy focus:ring-2 focus:ring-rose-accent/30" />
                <input required placeholder="Phone Number" value={loginForm.phone} onChange={(e)=>setLoginForm({...loginForm,phone:e.target.value})} className="rounded-lg border border-burgundy/20 bg-warm-cream/80 px-5 py-4 text-sm outline-none focus:border-burgundy focus:ring-2 focus:ring-rose-accent/30" />
                {error && <p className="rounded-lg bg-rose-accent/60 p-4 text-sm font-semibold text-burgundy">{error}</p>}
                <button disabled={loading} type="submit" className="rounded-md bg-burgundy px-8 py-4 text-sm font-semibold text-warm-cream transition hover:bg-[#63191d] disabled:opacity-60">{loading ? 'Logging in...' : 'Continue to Booking'}</button>
              </form>
            </>
          ) : result ? (
            <div className="rounded-lg bg-rose-accent/70 p-8 text-center text-[#5d4146] shadow-soft">
              <h2 className="text-2xl font-semibold text-burgundy">Table booked</h2>
              <p className="mt-3 text-sm leading-7">Thanks {result.name}! Your booking request for {result.guests} guests is saved for {result.date} at {result.time}.</p>
              <p className="mt-2 text-sm leading-7">Assigned table: {result.tableLabel}. Status: {result.status}.</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button onClick={()=>setResult(null)} className="rounded-md bg-burgundy px-5 py-3 text-sm font-semibold text-warm-cream transition hover:bg-[#63191d]">Make Another Booking</button>
                <Link to="/customer" className="rounded-md border border-burgundy/20 bg-white px-5 py-3 text-sm font-semibold text-burgundy transition hover:bg-rose-accent/90">View Status</Link>
              </div>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="text-2xl font-semibold text-burgundy">Reservation details</h2>
                  <p className="mt-2 text-sm text-[#6a4850]">Booking as {customer.name}.</p>
                </div>
                <Link to="/customer" className="w-fit rounded-md border border-burgundy/20 bg-white px-4 py-2 text-sm font-semibold text-burgundy transition hover:bg-rose-accent/90">My Status</Link>
              </div>

              <form onSubmit={submit} className="mt-8 grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input required type="number" min={1} max={8} placeholder="Guests" value={form.guests} onChange={(e)=>setForm({...form,guests:e.target.value})} className="rounded-lg border border-burgundy/20 bg-warm-cream/80 px-5 py-4 text-sm outline-none focus:border-burgundy focus:ring-2 focus:ring-rose-accent/30" />
                  <input required type="date" value={form.date} onChange={(e)=>setForm({...form,date:e.target.value})} className="rounded-lg border border-burgundy/20 bg-warm-cream/80 px-5 py-4 text-sm outline-none focus:border-burgundy focus:ring-2 focus:ring-rose-accent/30" />
                </div>
                <select required value={form.time} onChange={(e)=>setForm({...form,time:e.target.value})} className="rounded-lg border border-burgundy/20 bg-warm-cream/80 px-5 py-4 text-sm outline-none focus:border-burgundy focus:ring-2 focus:ring-rose-accent/30">
                  <option value="">Select Time</option>
                  {timeSlots.map((time) => <option key={time}>{time}</option>)}
                </select>
                <div className="rounded-lg border border-burgundy/10 bg-white/70 p-4">
                  <p className="text-sm font-semibold text-burgundy">{availableTables.length} matching tables available</p>
                  <p className="mt-1 text-sm text-[#6a4850]">{availableTables.length ? availableTables.map((table) => `${table.label} (${table.seats})`).join(', ') : 'Choose a different time or reduce guest count.'}</p>
                </div>
                {error && <p className="rounded-lg bg-rose-accent/60 p-4 text-sm font-semibold text-burgundy">{error}</p>}
                <textarea placeholder="Special Requests" value={form.requests} onChange={(e)=>setForm({...form,requests:e.target.value})} className="min-h-[140px] rounded-lg border border-burgundy/20 bg-warm-cream/80 px-5 py-4 text-sm outline-none focus:border-burgundy focus:ring-2 focus:ring-rose-accent/30"></textarea>
                <button disabled={loading} type="submit" className="rounded-md bg-burgundy px-8 py-4 text-sm font-semibold text-warm-cream transition hover:bg-[#63191d] disabled:opacity-60">{loading ? 'Saving...' : 'Confirm Reservation'}</button>
              </form>
            </>
          )}
        </div>
      </div>
    </main>
  )
}
