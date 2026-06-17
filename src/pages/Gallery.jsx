import React, {useMemo, useState} from 'react'

const galleryImages = Array.from({length:12}).map((_, idx) => ({
  src: `https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=800&q=80&sig=${idx}`,
  category: ['Food','Cakes','Interiors','Events','Moments'][idx % 5]
}))

const filters = ['All','Food','Cakes','Interiors','Events','Moments']

export default function Gallery(){
  const [active, setActive] = useState('All')
  const images = useMemo(() => galleryImages.filter(img => active === 'All' || img.category === active), [active])

  return (
    <main className="container mx-auto px-4 py-16">
      <div className="text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-[#8c5b65]">Gallery</p>
        <h1 className="mt-4 text-4xl font-semibold text-burgundy">A beautifully curated dessert story.</h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-[#6a4850]">Explore our gallery for inspiration and indulge in the mood of our cafe, cakes, and cozy dining moments.</p>
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        {filters.map(filter => (
          <button key={filter} onClick={() => setActive(filter)} className={`rounded-full px-5 py-3 text-sm font-semibold transition ${active === filter ? 'bg-burgundy text-warm-cream' : 'bg-white border border-burgundy/15 text-[#5d4146] hover:bg-rose-accent/90'}`}>
            {filter}
          </button>
        ))}
      </div>

      <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {images.map((image, idx) => (
          <div key={idx} className="mb-4 overflow-hidden rounded-lg border border-white/70 bg-white/90 shadow-soft break-inside-avoid">
            <img src={image.src} alt={image.category} className="w-full object-cover transition duration-500 hover:scale-105" />
            <div className="p-5">
              <span className="rounded-full bg-rose-accent/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-burgundy">{image.category}</span>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
