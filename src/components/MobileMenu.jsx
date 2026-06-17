import React, {useState} from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  {label:'Home', to:'/'},
  {label:'About Us', to:'/about'},
  {label:'Menu', to:'/menu'},
  {label:'Cake Studio', to:'/cake-studio'},
  {label:'Gallery', to:'/gallery'},
  {label:'Book a Table', to:'/book'},
  {label:'Customer Portal', to:'/customer'},
  {label:'Owner Login', to:'/admin'},
  {label:'Contact', to:'/contact'}
]

export default function MobileMenu(){
  const [open,setOpen] = useState(false)

  return (
    <div>
      <button aria-label="Open menu" onClick={()=>setOpen(true)} className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-rose-accent/95 text-burgundy shadow-lg shadow-burgundy/10 transition hover:bg-rose-accent">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="stroke-current"><path d="M3 6h18M3 12h18M3 18h18" strokeWidth="2" strokeLinecap="round"/></svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm">
            <motion.div initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={{type:'spring', stiffness:260, damping:24}} className="absolute right-0 top-0 h-full w-4/5 bg-warm-cream/95 p-6 shadow-soft">
              <button aria-label="Close menu" onClick={()=>setOpen(false)} className="mb-8 inline-flex items-center gap-2 rounded-full border border-burgundy/20 bg-white/85 px-4 py-2 text-sm font-semibold text-burgundy shadow-sm">
                Close
              </button>
              <nav className="flex flex-col gap-5 text-lg font-semibold text-[#5d4146]">
                {links.map(item => (
                  <Link key={item.to} to={item.to} onClick={()=>setOpen(false)} className="transition hover:text-burgundy">{item.label}</Link>
                ))}
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
