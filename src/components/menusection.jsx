import React from 'react'

export default function MenuSection({
  title,
  image,
  image2,
  items,
  reverse = false
}) {
  return (
    <section className="border-b border-burgundy/10 py-16">
      <div className={`grid items-center gap-10 lg:grid-cols-2 ${reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        <div className="relative pb-16">
          <img src={image} alt={title} className="h-[360px] w-full rounded-lg object-cover shadow-soft" />

          {image2 && (
            <img src={image2} alt={`${title} detail`} className="absolute -bottom-2 right-4 h-40 w-40 rounded-lg border-4 border-white object-cover shadow-2xl sm:h-48 sm:w-48" />
          )}
        </div>

        <div className="rounded-lg border border-burgundy/10 bg-white/75 p-6 shadow-sm">
          <h2 className="mb-8 text-4xl font-bold text-burgundy">
            {title}
          </h2>

          <div className="space-y-5">
            {items.map((item) => (
              <div key={item.name} className="flex items-start justify-between gap-4 border-b border-burgundy/10 pb-4 last:border-b-0 last:pb-0">
                <div>
                  <h3 className="text-lg font-semibold text-burgundy">
                    {item.name}
                  </h3>

                  {item.desc && (
                    <p className="text-sm text-[#6a4850]">
                      {item.desc}
                    </p>
                  )}
                </div>

                <span className="shrink-0 font-bold text-burgundy">
                  {item.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
