import React from 'react'
import { Link } from 'react-router-dom'

const images = [
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=900&q=80'
]

export default function GalleryPreview(){
  return (
    <section className="py-14">
      <div className="container mx-auto px-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#8c5b65]">Instagram Mood</p>
            <h3 className="mt-3 text-3xl font-semibold text-burgundy">Cafe corners made for your next post</h3>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#6a4850]">
              Interior photos and reels from Daily Delight will sit here once your cafe shots and Instagram ID are added.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="inline-flex rounded-md border border-burgundy bg-rose-accent/90 px-5 py-3 text-sm font-semibold text-burgundy transition hover:bg-rose-accent">Instagram</a>
            <Link to="/gallery" className="inline-flex rounded-md border border-burgundy/20 bg-white px-5 py-3 text-sm font-semibold text-burgundy transition hover:bg-rose-accent/90">View Gallery</Link>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {images.map((src, idx) => (
            <div key={src} className="overflow-hidden rounded-lg border border-white/70 bg-white/40 shadow-soft">
              <img src={src} alt={`Daily Delight cafe interior ${idx + 1}`} className="h-40 w-full object-cover transition duration-500 hover:scale-105" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
