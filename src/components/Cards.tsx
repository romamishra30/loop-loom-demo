import { Link } from 'react-router-dom';
import { ArrowRight, Download, Heart, ShoppingBag, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0 },
};

export function SectionTitle({ label, title, text }: { label: string; title: string; text?: string }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="mb-10 text-center">
      <span className="sticker inline-flex rounded-full border-2 border-white bg-white/90 px-5 py-2 text-xs font-black uppercase tracking-[0.25em] text-pink-500 shadow-lg">{label}</span>
      <h2 className="serif mx-auto mt-5 max-w-4xl text-5xl font-black leading-[0.92] md:text-7xl">{title}</h2>
      {text && <p className="mx-auto mt-5 max-w-2xl text-base font-bold leading-relaxed text-[#332b3a]/65 md:text-lg">{text}</p>}
    </motion.div>
  );
}

export function CollectionTile({
  item,
  index,
}: {
  item: {
    title: string;
    image: string;
    tag: string;
    path: string;
    color: string;
    caption?: string;
  };
  index: number;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -10, rotate: index % 2 ? 1 : -1 }}
      className="group overflow-hidden rounded-[2rem] border-[6px] border-white bg-white shadow-xl shadow-pink-200/40"
    >
      <Link to={item.path} className="block">
        <div className="relative h-[430px] overflow-hidden md:h-[470px]">
          <img
            src={item.image}
            alt={item.title}
            className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20" />

          <span className="absolute left-5 top-5 rotate-[-4deg] rounded-full bg-[#ffd56f] px-4 py-2 text-sm font-black uppercase text-[#332b3a] shadow-lg">
            {item.tag}
          </span>

          <div className="absolute bottom-4 left-4 right-4 rounded-[1.5rem] border-2 border-white bg-white/75 p-4 shadow-xl backdrop-blur-sm">
            <h3 className="serif text-2xl font-black leading-none text-[#332b3a] md:text-3xl">
              {item.title}
            </h3>

            {item.caption && (
              <p className="mt-2 line-clamp-2 text-xs font-bold leading-snug text-[#332b3a]/65 md:text-sm">
                {item.caption}
              </p>
            )}

            <span className="mt-3 inline-flex items-center gap-2 text-sm font-black text-pink-500">
              Explore <ArrowRight size={16} />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export function ProductCard({ product, index }: { product: { name: string; price: string; image: string; badge: string; icon: any }; index: number }) {
  const Icon = product.icon || ShoppingBag;
  return (
    <motion.article
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.18 }}
      transition={{ delay: index * 0.04 }}
      whileHover={{ y: -8 }}
      className="card-pop rounded-[2rem] border-[5px] border-white bg-white p-4"
    >
      <div className="relative overflow-hidden rounded-[1.55rem] bg-pink-50">
        <img src={product.image} alt={product.name} className="h-72 w-full object-cover transition duration-700 hover:scale-110" />
        <span className="absolute left-4 top-4 rounded-full bg-[#ffd56f] px-4 py-2 text-xs font-black uppercase tracking-wider text-[#332b3a] shadow-lg">{product.badge}</span>
        <button className="absolute right-4 top-4 rounded-full bg-white/95 p-3 text-pink-500 shadow-lg transition hover:scale-110" aria-label="Add to wishlist"><Heart size={19} /></button>
      </div>
      <div className="p-3">
        <h3 className="serif text-3xl font-black leading-none">{product.name}</h3>
        <div className="my-3 flex text-orange-400">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={17} fill="currentColor" />)}</div>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-black text-pink-500">{product.price}</span>
          <Link to="/contact" className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-r from-pink-400 to-violet-400 text-white shadow-lg transition hover:rotate-12 hover:scale-110"><Icon size={20} /></Link>
        </div>
      </div>
    </motion.article>
  );
}

export function PatternCard({ card, index }: { card: { title: string; level: string; time: string; price: string; image?: string }; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, rotate: index % 2 ? 3 : -3, y: 25 }}
      whileInView={{ opacity: 1, rotate: index % 2 ? 1.5 : -1.5, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      whileHover={{ rotate: 0, y: -8 }}
      className="overflow-hidden rounded-[2rem] border-[4px] border-[#332b3a] bg-[#fff3c7] shadow-[10px_10px_0_#ff7ab6]"
    >
      <div className="relative h-60 overflow-hidden bg-white">
        {card.image ? <img src={card.image} alt={card.title} className="h-full w-full object-cover" /> : <Download className="mx-auto mt-16 text-pink-500" size={48} />}
        <p className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 text-xs font-black uppercase tracking-widest text-violet-500 shadow-lg">PDF Pattern</p>
      </div>
      <div className="p-6">
        <h3 className="serif text-3xl font-black leading-none">{card.title}</h3>
        <p className="mt-3 font-bold text-[#332b3a]/65">{card.level} • {card.time}</p>
        <div className="mt-5 flex items-center justify-between">
          <span className="text-2xl font-black">{card.price}</span>
          <Link to="/contact" className="rounded-full bg-[#332b3a] px-5 py-3 font-black text-white transition hover:bg-pink-500">Get</Link>
        </div>
      </div>
    </motion.article>
  );
}

export function ImageMosaic({ images }: { images: string[] }) {
  return (
    <div className="grid auto-rows-[170px] grid-cols-2 gap-4 md:grid-cols-4 lg:auto-rows-[210px]">
      {images.map((src, i) => (
        <motion.div
          key={src + i}
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ delay: (i % 8) * 0.03 }}
          className={`group relative overflow-hidden rounded-[2rem] border-[5px] border-white shadow-xl ${i % 7 === 0 ? 'row-span-2' : ''} ${i % 9 === 0 ? 'md:col-span-2' : ''}`}
        >
          <img src={src} alt={`Crochet gallery ${i + 1}`} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#332b3a]/70 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
          <span className="absolute bottom-4 left-4 translate-y-6 rounded-full bg-white px-4 py-2 text-sm font-black text-pink-500 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">save inspo</span>
        </motion.div>
      ))}
    </div>
  );
}
