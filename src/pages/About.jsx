import React from 'react'

const timeline = [
  {year:'The spark', title:'A love for dessert becomes a dream', text:'The idea for Daily Delight began with a simple wish: create a place where desserts feel personal, beautiful, and comforting.'},
  {year:'Recipe trials', title:'Testing waffles, brownies, and cakes', text:'From batters to toppings, every recipe was refined to balance indulgence, texture, and the signature Daily Delight style.'},
  {year:'Cafe planning', title:'Designing the guest experience', text:'The cafe was shaped around warm service, cozy corners, celebration-ready cakes, and a menu people could come back to often.'},
  {year:'Opening day', title:'Daily Delight welcomes its guests', text:'The doors opened with handcrafted desserts, boba chills, and the hope that every visit would feel like a small celebration.'},
]

export default function About(){
  return (
    <main className="space-y-16">
      <section className="bg-[radial-gradient(circle_at_top_left,_rgba(241,209,212,0.24),transparent_28%)] py-16">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.3em] text-[#8c5b65]">About Us</p>
              <h1 className="text-4xl font-semibold text-burgundy sm:text-5xl">Where premium desserts and cozy comfort meet.</h1>
              <p className="max-w-2xl text-base leading-8 text-[#6a4850]">Daily Delight was created to make every dessert moment feel celebratory. Our kitchen blends playful flavors, elegant textures, and warm hospitality to craft a cafe experience for treats, gatherings, and custom celebrations.</p>
            </div>
            <div className="glass-card rounded-lg border border-white/70 p-8 shadow-soft">
              <p className="text-sm uppercase tracking-[0.3em] text-[#8c5b65]">Our promise</p>
              <h2 className="mt-4 text-3xl font-semibold text-burgundy">Crafted daily. Styled beautifully. Shared with joy.</h2>
              <ul className="mt-6 space-y-4 text-sm leading-7 text-[#6a4850]">
                <li>Handcrafted desserts using thoughtful ingredients.</li>
                <li>Cozy cafe seating in a warm, inviting setting.</li>
                <li>Bespoke cake design for milestone celebrations.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="owner" className="container mx-auto px-4">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="overflow-hidden rounded-lg border border-burgundy/10 bg-white shadow-soft">
            <div className="flex min-h-[440px] items-center justify-center bg-rose-accent/45 p-8">
              <div className="flex h-64 w-64 items-center justify-center rounded-full border border-burgundy/15 bg-white text-center text-sm font-semibold uppercase tracking-[0.2em] text-burgundy shadow-md">
                Owner Photo
              </div>
            </div>
            <div className="p-8">
              <p className="text-sm uppercase tracking-[0.3em] text-[#8c5b65]">Know your owner</p>
              <h2 className="mt-4 text-3xl font-semibold text-burgundy">The heart behind Daily Delight.</h2>
              <p className="mt-4 text-sm leading-7 text-[#6a4850]">Add your sister's name, photo, and personal story here. This section is built for a warm founder introduction that makes guests feel connected to the cafe.</p>
            </div>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#8c5b65]">Her journey</p>
            <h2 className="mt-4 text-3xl font-semibold text-burgundy">From first idea to a cafe filled with sweet moments.</h2>
            <div className="mt-8 space-y-5">
              {timeline.map((item) => (
                <article key={item.title} className="rounded-lg border border-burgundy/10 bg-white/85 p-6 shadow-soft">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#8c5b65]">{item.year}</p>
                  <h3 className="mt-2 text-xl font-semibold text-burgundy">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#6a4850]">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="glass-card rounded-lg border border-white/70 p-8 shadow-soft">
            <h3 className="text-xl font-semibold text-burgundy">Our Story</h3>
            <p className="mt-4 text-sm leading-7 text-[#6a4850]">A dessert cafe created around handcrafted waffles, brownies, cheesecakes, boba chills, and custom cakes.</p>
          </div>
          <div className="glass-card rounded-lg border border-white/70 p-8 shadow-soft">
            <h3 className="text-xl font-semibold text-burgundy">Our Ingredients</h3>
            <p className="mt-4 text-sm leading-7 text-[#6a4850]">We build each dessert with texture, flavor, freshness, and presentation in mind.</p>
          </div>
          <div className="glass-card rounded-lg border border-white/70 p-8 shadow-soft">
            <h3 className="text-xl font-semibold text-burgundy">Our Experience</h3>
            <p className="mt-4 text-sm leading-7 text-[#6a4850]">From table bookings to celebrations, every guest should feel welcomed and remembered.</p>
          </div>
        </div>
      </section>
    </main>
  )
}
