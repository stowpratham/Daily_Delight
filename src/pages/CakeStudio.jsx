import React, {useState} from 'react'

const designs = [
  {title:'Floral Elegance', description:'Soft blush tones with delicate sugar flowers.'},
  {title:'Modern Minimal', description:'Clean lines, luxurious texture, and subtle shine.'},
  {title:'Celebration Luxe', description:'Bold layers and statement details for events.'}
]

export default function CakeStudio(){
  const [form, setForm] = useState({name:'', phone:'', occasion:'', flavour:'', date:'', message:''})
  const [sent, setSent] = useState(false)

  function submit(e){
    e.preventDefault()
    setSent(true)
  }

  return (
    <main className="container mx-auto px-4 py-16 space-y-16">
      <section className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] items-center">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.3em] text-[#8c5b65]">Cake Studio</p>
          <h1 className="text-4xl font-semibold text-burgundy">Custom cakes designed for your sweetest moments.</h1>
          <p className="max-w-2xl text-base leading-8 text-[#6a4850]">Our bespoke cake studio brings your vision to life with premium ingredients, elegant styling, and a seamless ordering experience.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="glass-card rounded-lg border border-white/70 p-6 shadow-soft">
              <h3 className="font-semibold text-burgundy">Design Consultation</h3>
              <p className="mt-3 text-sm leading-7 text-[#6a4850]">Work with our team to select flavors, decor, and presentation that reflect your celebration.</p>
            </div>
            <div className="glass-card rounded-lg border border-white/70 p-6 shadow-soft">
              <h3 className="font-semibold text-burgundy">Personalized Flavors</h3>
              <p className="mt-3 text-sm leading-7 text-[#6a4850]">From classic vanilla to rich salted caramel, every cake is crafted to taste exquisite.</p>
            </div>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {designs.map(item => (
            <div key={item.title} className="glass-card rounded-lg border border-white/70 p-6 shadow-soft">
              <h3 className="text-xl font-semibold text-burgundy">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#6a4850]">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[#8c5b65]">Enquiry</p>
          <h2 className="mt-3 text-3xl font-semibold text-burgundy">Begin your custom cake journey.</h2>
        </div>

        {!sent ? (
          <form onSubmit={submit} className="grid gap-6 rounded-lg border border-burgundy/10 bg-white/90 p-8 shadow-soft md:grid-cols-2">
            <input required placeholder="Your Name" value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} className="rounded-3xl border border-burgundy/20 bg-warm-cream/80 px-5 py-4 text-sm outline-none focus:border-burgundy focus:ring-2 focus:ring-rose-accent/30" />
            <input required placeholder="Phone Number" value={form.phone} onChange={(e)=>setForm({...form,phone:e.target.value})} className="rounded-3xl border border-burgundy/20 bg-warm-cream/80 px-5 py-4 text-sm outline-none focus:border-burgundy focus:ring-2 focus:ring-rose-accent/30" />
            <input placeholder="Occasion" value={form.occasion} onChange={(e)=>setForm({...form,occasion:e.target.value})} className="rounded-3xl border border-burgundy/20 bg-warm-cream/80 px-5 py-4 text-sm outline-none focus:border-burgundy focus:ring-2 focus:ring-rose-accent/30" />
            <input type="date" value={form.date} onChange={(e)=>setForm({...form,date:e.target.value})} className="rounded-3xl border border-burgundy/20 bg-warm-cream/80 px-5 py-4 text-sm outline-none focus:border-burgundy focus:ring-2 focus:ring-rose-accent/30" />
            <input placeholder="Preferred Flavor" value={form.flavour} onChange={(e)=>setForm({...form,flavour:e.target.value})} className="md:col-span-2 rounded-3xl border border-burgundy/20 bg-warm-cream/80 px-5 py-4 text-sm outline-none focus:border-burgundy focus:ring-2 focus:ring-rose-accent/30" />
            <textarea placeholder="Tell us your vision" value={form.message} onChange={(e)=>setForm({...form,message:e.target.value})} className="md:col-span-2 min-h-[160px] rounded-3xl border border-burgundy/20 bg-warm-cream/80 px-5 py-4 text-sm outline-none focus:border-burgundy focus:ring-2 focus:ring-rose-accent/30" />
            <button type="submit" className="md:col-span-2 rounded-full bg-burgundy px-8 py-4 text-sm font-semibold text-warm-cream transition hover:bg-[#63191d]">Send Enquiry</button>
          </form>
        ) : (
          <div className="rounded-lg border border-burgundy/10 bg-rose-accent/60 p-8 text-center shadow-soft">
            <h3 className="text-xl font-semibold text-burgundy">Thank you!</h3>
            <p className="mt-3 text-sm leading-7 text-[#6a4850]">Your custom cake enquiry is on its way. We’ll be in touch soon to bring your celebration to life.</p>
          </div>
        )}
      </section>
    </main>
  )
}
