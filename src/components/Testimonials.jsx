import React from 'react'

const reviews = [
  {name:'Sofia', text:'The Nutella cheesecake was beyond dreamy. The space felt cozy, polished, and perfect for dessert plans.'},
  {name:'Aman', text:'A beautiful cafe for celebrations. The cake studio team understood our idea and made it feel special.'},
  {name:'Mia', text:'Every dessert looked gorgeous and tasted even better than it looked.'}
]

export default function Testimonials(){
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[#8c5b65]">Guest love</p>
          <h3 className="mt-3 text-3xl font-semibold text-burgundy">Sweet reviews from happy guests</h3>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map(review => (
            <article key={review.name} className="glass-card rounded-lg border border-white/60 p-8 shadow-soft">
              <p className="text-base leading-8 text-[#5d4146]">&quot;{review.text}&quot;</p>
              <div className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-burgundy">{review.name}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
