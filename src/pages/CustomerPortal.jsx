import React, {useEffect, useState} from 'react'
import { Link } from 'react-router-dom'
import { clearCustomerSession, getBookings, getCustomerSession, loginCustomer, saveCustomerSession } from '../data/bookingStore'

export default function CustomerPortal(){
  const [customer, setCustomer] = useState(getCustomerSession())
  const [form, setForm] = useState({name: customer?.name || '', phone: customer?.phone || ''})
  const [bookings, setBookings] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!customer) return
    getBookings(customer.phone)
      .then((data) => setBookings(data.bookings || []))
      .catch((err) => setError(err.message))
  }, [customer])

  async function login(e){
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const data = await loginCustomer({name: form.name.trim(), phone: form.phone.trim()})
      saveCustomerSession(data.customer)
      setCustomer(data.customer)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function logout(){
    clearCustomerSession()
    setCustomer(null)
    setBookings([])
  }

  if (!customer) {
    return (
      <main className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-xl rounded-lg border border-burgundy/10 bg-white/90 p-8 shadow-soft">
          <p className="text-sm uppercase tracking-[0.3em] text-[#8c5b65]">Customer Login</p>
          <h1 className="mt-4 text-4xl font-semibold text-burgundy">Check your booking status.</h1>
          <p className="mt-4 text-sm leading-7 text-[#6a4850]">Use the same name and phone number you use while booking a table.</p>
          <form onSubmit={login} className="mt-8 grid gap-4">
            <input required placeholder="Name" value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} className="rounded-lg border border-burgundy/20 bg-warm-cream/80 px-5 py-4 text-sm outline-none focus:border-burgundy focus:ring-2 focus:ring-rose-accent/30" />
            <input required placeholder="Phone Number" value={form.phone} onChange={(e)=>setForm({...form,phone:e.target.value})} className="rounded-lg border border-burgundy/20 bg-warm-cream/80 px-5 py-4 text-sm outline-none focus:border-burgundy focus:ring-2 focus:ring-rose-accent/30" />
            {error && <p className="rounded-lg bg-rose-accent/60 p-4 text-sm font-semibold text-burgundy">{error}</p>}
            <button disabled={loading} type="submit" className="rounded-md bg-burgundy px-8 py-4 text-sm font-semibold text-warm-cream transition hover:bg-[#63191d] disabled:opacity-60">{loading ? 'Logging in...' : 'Login'}</button>
          </form>
        </div>
      </main>
    )
  }

  return (
    <main className="container mx-auto px-4 py-16">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-[#8c5b65]">Customer Portal</p>
          <h1 className="mt-4 text-4xl font-semibold text-burgundy">Welcome, {customer.name}</h1>
          <p className="mt-3 text-sm leading-7 text-[#6a4850]">Book a table or track your reservation status below.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/book" className="rounded-md bg-burgundy px-5 py-3 text-sm font-semibold text-warm-cream transition hover:bg-[#63191d]">Book a Table</Link>
          <button onClick={logout} className="rounded-md border border-burgundy/20 bg-white px-5 py-3 text-sm font-semibold text-burgundy transition hover:bg-rose-accent/90">Logout</button>
        </div>
      </div>

      {error && <p className="mt-8 rounded-lg bg-rose-accent/60 p-4 text-sm font-semibold text-burgundy">{error}</p>}

      <section className="mt-10 grid gap-5">
        {bookings.length === 0 ? (
          <div className="rounded-lg border border-burgundy/10 bg-white/85 p-8 text-[#6a4850] shadow-soft">
            No bookings found for this phone number yet.
          </div>
        ) : bookings.map((booking) => (
          <article key={booking.id} className="rounded-lg border border-burgundy/10 bg-white/90 p-6 shadow-soft">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-[#8c5b65]">{booking.id}</p>
                <h2 className="mt-2 text-2xl font-semibold text-burgundy">{booking.date} at {booking.time}</h2>
                <p className="mt-2 text-sm text-[#6a4850]">{booking.guests} guests, {booking.tableLabel}</p>
              </div>
              <span className="w-fit rounded-md bg-rose-accent px-4 py-2 text-sm font-semibold text-burgundy">{booking.status}</span>
            </div>
            {booking.requests && <p className="mt-4 text-sm leading-7 text-[#6a4850]">Request: {booking.requests}</p>}
          </article>
        ))}
      </section>
    </main>
  )
}
