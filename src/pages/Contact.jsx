import React, {useState} from 'react'

export default function Contact(){
  const [sent, setSent] = useState(false)

  return (
    <main className="container mx-auto px-4 py-16">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-[#8c5b65]">Contact</p>
          <h1 className="mt-4 text-4xl font-semibold text-burgundy">Let’s make your dessert plans unforgettable.</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-[#6a4850]">Reach out for reservations, cake consultations, or any sweet inspiration. We’re always ready to help you craft the perfect indulgence.</p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <div className="glass-panel rounded-lg border border-white/70 p-6 shadow-soft">
              <p className="text-sm uppercase tracking-[0.3em] text-[#8c5b65]">Address</p>
              <p className="mt-3 text-sm leading-7 text-[#6a4850]">123 Delight Avenue, Pleasantville</p>
            </div>
            <div className="glass-panel rounded-lg border border-white/70 p-6 shadow-soft">
              <p className="text-sm uppercase tracking-[0.3em] text-[#8c5b65]">Hours</p>
              <p className="mt-3 text-sm leading-7 text-[#6a4850]">Mon–Sun: 8:00 AM – 8:00 PM</p>
            </div>
          </div>
        </div>

        <div className="glass-card rounded-lg border border-white/70 p-8 shadow-soft">
          {!sent ? (
            <form onSubmit={(e)=>{e.preventDefault(); setSent(true)}} className="grid gap-4">
              <input required placeholder="Name" className="rounded-3xl border border-burgundy/20 bg-warm-cream/80 px-5 py-4 text-sm outline-none focus:border-burgundy focus:ring-2 focus:ring-rose-accent/30" />
              <input required type="email" placeholder="Email" className="rounded-3xl border border-burgundy/20 bg-warm-cream/80 px-5 py-4 text-sm outline-none focus:border-burgundy focus:ring-2 focus:ring-rose-accent/30" />
              <input placeholder="Phone" className="rounded-3xl border border-burgundy/20 bg-warm-cream/80 px-5 py-4 text-sm outline-none focus:border-burgundy focus:ring-2 focus:ring-rose-accent/30" />
              <textarea required placeholder="Message" className="min-h-[160px] rounded-3xl border border-burgundy/20 bg-warm-cream/80 px-5 py-4 text-sm outline-none focus:border-burgundy focus:ring-2 focus:ring-rose-accent/30"></textarea>
              <button type="submit" className="rounded-full bg-burgundy px-8 py-4 text-sm font-semibold text-warm-cream transition hover:bg-[#63191d]">Send Message</button>
            </form>
          ) : (
            <div className="rounded-lg bg-rose-accent/70 p-8 text-center text-[#6a4850] shadow-soft">
              <h3 className="text-xl font-semibold text-burgundy">Thank you!</h3>
              <p className="mt-4 text-sm leading-7">Your message has been received. We’ll respond shortly to bring your sweetest plans to life.</p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-14 h-[380px] overflow-hidden rounded-lg border border-white/70 bg-[radial-gradient(circle_at_center,_rgba(122,31,36,0.08),transparent_30%)] shadow-soft">
        <iframe title="Daily Delight location" src="https://maps.google.com/maps?q=pleasantville&t=&z=13&ie=UTF8&iwloc=&output=embed" className="h-full w-full" />
      </div>
    </main>
  )
}
