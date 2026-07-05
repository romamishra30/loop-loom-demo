import PageHero from '../components/PageHero';
import { SectionTitle } from '../components/Cards';
import { img, journal } from '../data/site';
import { motion } from 'framer-motion';

export default function Journal() {
  return (
    <>
      <PageHero badge="blog" title="Crochet moodboards, tips and tiny stories" text="Content ideas for handmade brands, styling tips and yarn inspiration." image={img.yarnPastel} />
      <section className="px-4 py-16 md:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionTitle label="Editorial" title="Posts that feel like cute Pinterest boards" />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {journal.map((j, i) => (
              <motion.article key={j.title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} whileHover={{ y: -8, rotate: i % 2 ? 1 : -1 }} className="overflow-hidden rounded-[2.5rem] border-[5px] border-white bg-white shadow-xl shadow-pink-200/40">
                <img src={j.image} alt={j.title} className="h-64 w-full object-cover" />
                <div className="p-8">
                  <span className="rounded-full bg-pink-400 px-4 py-2 text-sm font-black text-white">{j.tag}</span>
                  <h2 className="serif mt-8 text-4xl font-black leading-none">{j.title}</h2>
                  <p className="mt-5 font-semibold text-[#5c5363]">A short editorial-style post placeholder for your final content.</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
