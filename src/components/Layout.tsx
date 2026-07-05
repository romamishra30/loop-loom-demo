import { Outlet, Link, useLocation } from 'react-router-dom';
import { Instagram, Mail, Sparkles, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './Navbar';
import { img } from '../data/site';

export default function Layout() {
  const location = useLocation();
  return (
    <div className="min-h-screen pattern-bg text-[#332b3a]">
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main key={location.pathname} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <footer className="relative overflow-hidden bg-[#332b3a] px-6 py-16 text-white">
        <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full bg-pink-400 blur-3xl opacity-30" />
        <div className="absolute bottom-0 left-10 h-40 w-40 rounded-full bg-violet-400 blur-3xl opacity-20" />
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="mb-4 flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-pink-400 to-lemon font-black">L&L</div><h2 className="serif text-3xl font-black">Loop & Loom</h2></div>
            <p className="max-w-md text-white/70">Colorful crochet goods, playful DIY patterns and cozy workshops for handmade lovers.</p>
            <img src={img.bagColor} alt="Crochet footer" className="mt-6 h-32 w-56 rounded-[1.5rem] border-4 border-white/20 object-cover" />
            <div className="mt-6 flex gap-3"><Instagram /><Mail /></div>
          </div>
          <div><h3 className="mb-4 font-black text-[#ffd56f]">Shop</h3><Link className="block py-1 text-white/70 hover:text-white" to="/collections">Collections</Link><Link className="block py-1 text-white/70 hover:text-white" to="/patterns">Patterns</Link><Link className="block py-1 text-white/70 hover:text-white" to="/contact">Custom Orders</Link></div>
          <div><h3 className="mb-4 font-black text-[#ffd56f]">Learn</h3><Link className="block py-1 text-white/70 hover:text-white" to="/workshops">Workshops</Link><Link className="block py-1 text-white/70 hover:text-white" to="/journal">Journal</Link><Link className="block py-1 text-white/70 hover:text-white" to="/about">Our Story</Link></div>
          <div><h3 className="mb-4 font-black text-[#ffd56f]">Vibe</h3><p className="text-white/70">Pastel. Funky. Handmade. Pinterest-ready.</p><Link to="/contact" className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 font-black hover:bg-white/20"><Sparkles size={18}/> Start a custom order <ArrowUpRight size={16} /></Link></div>
        </div>
      </footer>
    </div>
  );
}
