import PageHero from '../components/PageHero';
import { contactCards, img } from '../data/site';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <>
      <PageHero badge="custom order" title="Send your idea. We'll make it cute." text="Use this page for pre-orders, wholesale requests, workshop booking and customer enquiries." image={img.flowers} />
      <section className="px-4 py-16 md:px-6">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <div className="space-y-5">
            {contactCards.map((c, i) => { const Icon = c.icon; return (
              <motion.div key={c.title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="rounded-[2rem] border-4 border-white bg-white/90 p-7 shadow-xl">
                <Icon className="mb-4 text-pink-500" size={34}/>
                <h3 className="serif text-4xl font-black">{c.title}</h3>
                <p className="mt-2 font-bold text-[#5c5363]">{c.text}</p>
              </motion.div>
            );})}
          </div>
          <form className="rounded-[3rem] bg-[#332b3a] p-8 text-white shadow-2xl md:p-10">
            <p className="font-black uppercase tracking-[0.25em] text-[#ffd56f]">request form</p>
            <h2 className="serif mt-3 text-5xl font-black leading-none">Tell us your crochet idea</h2>
            <div className="mt-8 grid gap-4">
              <input className="rounded-2xl border-0 px-5 py-4 font-bold text-[#332b3a] outline-none ring-pink-300 focus:ring-4" placeholder="Your name" />
              <input className="rounded-2xl border-0 px-5 py-4 font-bold text-[#332b3a] outline-none ring-pink-300 focus:ring-4" placeholder="Email / Instagram" />
              <select className="rounded-2xl border-0 px-5 py-4 font-bold text-[#332b3a] outline-none ring-pink-300 focus:ring-4"><option>Custom bag</option><option>Top / outfit</option><option>Plushie</option><option>Workshop</option></select>
              <textarea className="min-h-40 rounded-2xl border-0 px-5 py-4 font-bold text-[#332b3a] outline-none ring-pink-300 focus:ring-4" placeholder="Describe colors, size, deadline..." />
              <button type="button" className="rounded-full bg-[#ffd56f] px-8 py-4 font-black text-[#332b3a] transition hover:-translate-y-1">Submit Request</button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
