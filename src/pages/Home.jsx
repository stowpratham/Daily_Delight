import React from 'react'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import Testimonials from '../components/Testimonials'
import GalleryPreview from '../components/GalleryPreview'

export default function Home(){
  return (
    <main className="space-y-16">
      <Hero />

      <section className="container mx-auto px-4">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
          <div className="glass-panel rounded-lg border border-white/70 p-8 shadow-soft">
            <p className="text-sm uppercase tracking-[0.3em] text-[#8c5b65]">Our story</p>
            <h2 className="mt-4 text-3xl font-semibold text-burgundy">A dessert cafe built with warmth, detail, and everyday celebration.</h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[#6a4850]">
              Daily Delight is made for the moments people actually remember: a waffle shared after class, brownies packed for friends, boba on a slow evening, and cakes that become part of the celebration.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-8 text-[#6a4850]">
              The cafe brings together handcrafted desserts, cozy hospitality, and a menu that feels playful without losing its premium touch.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/menu" className="rounded-md bg-burgundy px-6 py-3 text-sm font-semibold text-warm-cream transition hover:bg-[#63191d]">View Menu</Link>
              <Link to="/book" className="rounded-md border border-burgundy px-6 py-3 text-sm font-semibold text-burgundy transition hover:bg-rose-accent/90">Reserve a Table</Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-burgundy/10 bg-white shadow-soft">
            <div className="grid min-h-full sm:grid-cols-[0.9fr_1.1fr]">
              <div className="flex min-h-72 items-center justify-center bg-rose-accent/45 p-6">
                <div className="flex h-48 w-48 items-center justify-center rounded-full border border-burgundy/15 bg-white text-center text-sm font-semibold uppercase tracking-[0.2em] text-burgundy shadow-md">
                  Owner Photo
                </div>
              </div>
              <div className="p-8">
                <p className="text-sm uppercase tracking-[0.3em] text-[#8c5b65]">Know your owner</p>
                <h3 className="mt-4 text-3xl font-semibold text-burgundy">Meet the heart behind Daily Delight.</h3>
                <p className="mt-5 text-base leading-8 text-[#6a4850]">
                  This space is reserved for your sister's photo and story: why she started Daily Delight, what she loves baking most, and the feeling she wants every guest to leave with.
                </p>
                <Link to="/about#owner" className="mt-6 inline-flex rounded-md bg-burgundy px-5 py-3 text-sm font-semibold text-warm-cream transition hover:bg-[#63191d]">
                  Know more
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[radial-gradient(circle_at_top,_rgba(241,209,212,0.18),transparent_36%)] py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#8c5b65]">Flavor stories</p>
              <h2 className="mt-4 text-3xl font-semibold text-burgundy">Watch the making of our waffles and brownies.</h2>
              <p className="mt-4 max-w-xl text-base leading-8 text-[#6a4850]">
                This section is ready for your behind-the-scenes cafe video: batter hitting the waffle iron, brownies being sliced, toppings going on, and the final plate leaving the counter.
              </p>
            </div>

            <div className="overflow-hidden rounded-lg border border-burgundy/10 bg-white shadow-soft">
              <div className="relative aspect-video bg-[#2f2225]">
                <img src="/images/menu/brownies/cover.jpg" alt="Brownie preparation preview" className="h-full w-full object-cover opacity-55" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/90 text-3xl text-burgundy shadow-lg">
                    &#9654;
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm font-semibold text-burgundy">Behind the counter video</p>
                <p className="text-sm text-[#6a4850]">Waffles, brownies, toppings, and cafe prep.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />
      <GalleryPreview />
    </main>
  )
}
