import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function PageHero({ title, text, badge, image }: { title: string; text: string; badge: string; image?: string }) {
  return (
    <section className="px-4 pb-12 pt-32 md:px-6 md:pt-36">
      <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} className="relative mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] border-[6px] border-white bg-gradient-to-br from-pink-100 via-cream to-violet-100 p-8 shadow-2xl shadow-pink-200/40 md:grid-cols-[1fr_.8fr] md:p-12 lg:p-16">
        <div className="absolute -left-12 top-12 h-40 w-40 rounded-full bg-pink-300 blur-3xl opacity-40" />
        <div className="absolute -right-8 bottom-12 h-44 w-44 rounded-full bg-[#ffd56f] blur-3xl opacity-50" />
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-black uppercase tracking-[0.25em] text-pink-500 shadow-lg"><Sparkles size={16} />{badge}</span>
          <h1 className="serif mt-6 max-w-3xl text-5xl font-black leading-[0.9] md:text-7xl lg:text-8xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg font-bold leading-relaxed text-[#332b3a]/65">{text}</p>
        </div>
        {image && <img src={image} alt={title} className="relative z-10 mt-8 h-80 w-full rotate-2 rounded-[2rem] border-[6px] border-white object-cover shadow-[12px_12px_0_#ffd56f] md:mt-0" />}
      </motion.div>
    </section>
  );
}
