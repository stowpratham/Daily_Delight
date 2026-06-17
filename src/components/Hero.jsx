import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Hero(){
  return (
    <section className="relative overflow-hidden bg-[#fff9f6] pt-16 pb-12">
      <div className="container mx-auto px-4">
        <div className="grid min-h-[calc(100vh-104px)] gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.8}} className="space-y-6">
            <span className="inline-flex rounded-md border border-burgundy/15 bg-white px-4 py-2 text-sm uppercase tracking-[0.25em] text-burgundy shadow-sm">Dessert cafe and cake studio</span>
            <h1 className="max-w-3xl text-5xl font-extrabold leading-tight text-burgundy sm:text-6xl">
              Daily Delight
            </h1>
            <p className="max-w-xl text-xl font-semibold leading-8 text-[#5b343b]">
              Waffles, cheesecakes, boba chills, brownies, and celebration cakes made fresh for everyday indulgence.
            </p>
            <p className="max-w-xl text-base leading-8 text-[#6a4850]">
              Drop in for a cozy dessert date, pick up a box for the table, or plan a custom cake with our studio team.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/menu" className="inline-flex items-center justify-center rounded-md bg-burgundy px-6 py-3 text-sm font-semibold text-warm-cream shadow-lg shadow-burgundy/15 transition hover:bg-[#63191d]">Explore Menu</Link>
              <Link to="/book" className="inline-flex items-center justify-center rounded-md border border-burgundy bg-white px-6 py-3 text-sm font-semibold text-burgundy transition hover:bg-rose-accent/90">Book a Table</Link>
              <Link to="/cake-studio" className="inline-flex items-center justify-center rounded-md bg-rose-accent px-6 py-3 text-sm font-semibold text-burgundy transition hover:bg-rose-accent/80">Order Cakes</Link>
            </div>
            <div className="grid max-w-xl grid-cols-3 gap-3 pt-3 text-sm text-[#6a4850]">
              <div className="border-l-2 border-burgundy/40 pl-3"><strong className="block text-xl text-burgundy">9+</strong> Menu categories</div>
              <div className="border-l-2 border-burgundy/40 pl-3"><strong className="block text-xl text-burgundy">Fresh</strong> Made daily</div>
              <div className="border-l-2 border-burgundy/40 pl-3"><strong className="block text-xl text-burgundy">Custom</strong> Cakes</div>
            </div>
          </motion.div>

          <motion.div initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} transition={{duration:0.9}} className="relative">
            <img src="/images/menu/waffles/cover.jpg" alt="Daily Delight waffle" className="h-[520px] w-full rounded-lg object-cover shadow-soft" />
            <div className="absolute bottom-5 left-5 right-5 grid gap-3 rounded-lg border border-white/70 bg-white/90 p-4 shadow-lg backdrop-blur md:grid-cols-3">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#8c5b65]">Must try</p>
                <h2 className="mt-1 text-lg font-semibold text-burgundy">KitKat Waffle</h2>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#8c5b65]">Guest pick</p>
                <h2 className="mt-1 text-lg font-semibold text-burgundy">Nutella Cheesecake</h2>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#8c5b65]">Refresh</p>
                <h2 className="mt-1 text-lg font-semibold text-burgundy">Blue Lagoon Boba</h2>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
