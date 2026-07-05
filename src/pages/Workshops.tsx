import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { ImageMosaic, SectionTitle } from '../components/Cards';
import { galleryImages, img, workshops } from '../data/site';
import { motion } from 'framer-motion';

export default function Workshops() {
  return (
    <>
      <PageHero badge="learn with us" title="Crochet workshops that feel like a craft party" text="Beginner batches, plushie pop-ups and color theory sessions for creators." image={img.hands} />
      <section className="px-4 py-16 md:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionTitle label="Batches" title="Book your seat" />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {workshops.map((w, i) => {
              const Icon = w.icon;
              return (
                <motion.div key={w.title} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} whileHover={{ y: -8 }} className="overflow-hidden rounded-[2.5rem] border-[6px] border-white bg-white shadow-2xl shadow-pink-200/40">
                  <img src={w.image} alt={w.title} className="h-72 w-full object-cover" />
                  <div className={`p-7 ${w.tone}`}>
                    <Icon className="mb-4 text-pink-500" size={34} />
                    <h3 className="serif text-4xl font-black leading-none">{w.title}</h3>
                    <p className="mt-3 font-black text-violet-500">{w.date} • {w.seats}</p>
                    <Link to="/contact" className="mt-6 inline-block rounded-full bg-[#332b3a] px-6 py-3 font-black text-white">Reserve</Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="px-4 py-16 md:px-6"><div className="mx-auto max-w-7xl"><SectionTitle label="Workshop mood" title="Tables full of yarn, hooks and cute projects" /><ImageMosaic images={galleryImages.slice(10, 26)} /></div></section>
    </>
  );
}
