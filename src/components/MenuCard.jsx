import React from 'react'

export default function MenuCard({item}){
  return (
    <article className="glass-card overflow-hidden rounded-lg border border-white/60 shadow-soft">
      <div className="h-52 bg-[url('https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80')] bg-cover bg-center"></div>
      <div className="p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-rose-accent/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-burgundy">{item.cat}</span>
          {item.popular && <span className="rounded-full bg-burgundy px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-warm-cream">Popular</span>}
        </div>
        <h4 className="mt-4 text-xl font-semibold text-burgundy">{item.name}</h4>
        <p className="mt-3 text-sm leading-7 text-[#6a4850]">{item.desc}</p>
        <div className="mt-5 flex items-center justify-between text-sm font-semibold text-burgundy">
          <span>{item.price}</span>
          <button className="rounded-full border border-burgundy/20 bg-white/90 px-4 py-2 transition hover:bg-rose-accent/90">Add</button>
        </div>
      </div>
    </article>
  )
}
