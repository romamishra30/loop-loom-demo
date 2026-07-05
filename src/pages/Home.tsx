import { Link } from "react-router-dom";
import { ArrowRight, Play, Sparkles, Wand2, Heart, Star, Flower2 } from "lucide-react";
import { motion } from "framer-motion";
import {
  CollectionTile,
  ImageMosaic,
  ProductCard,
  SectionTitle,
} from "../components/Cards";
import {
  collections,
  galleryImages,
  heroSlides,
  img,
  products,
  stats,
} from "../data/site";

const floatAnim = {
  y: [0, -14, 0],
  rotate: [0, 4, 0],
};

const doodles = [
  { icon: Heart, className: "left-[46%] top-[22%] text-pink-400", delay: 0 },
  { icon: Star, className: "left-[49%] top-[34%] text-yellow-400", delay: 0.3 },
  { icon: Flower2, className: "right-[4%] top-[23%] text-pink-400", delay: 0.6 },
];

export default function Home() {
  return (
    <>
      <section className="relative min-h-screen overflow-hidden px-4 pb-14 pt-28 md:px-6 md:pb-16 md:pt-32">
        <motion.div
          animate={floatAnim}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute left-8 top-36 h-28 w-28 rounded-full bg-pink-300 opacity-60 blur-2xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 7, repeat: Infinity }}
          className="absolute bottom-28 right-12 h-32 w-32 rounded-full bg-[#ffd56f] opacity-70 blur-2xl"
        />

        {doodles.map(({ icon: Icon, className, delay }) => (
          <motion.div
            key={className}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: [1, 1.15, 1], rotate: [0, 8, 0] }}
            transition={{ delay, duration: 3, repeat: Infinity }}
            className={`pointer-events-none absolute hidden md:block ${className}`}
          >
            <Icon size={42} strokeWidth={2.5} />
          </motion.div>
        ))}

        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1fr_.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative z-10"
          >
            <motion.span
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="inline-flex items-center gap-2 rounded-full border-2 border-white bg-white/90 px-5 py-2 font-black uppercase tracking-[0.25em] text-pink-500 shadow-xl"
            >
              <Sparkles size={16} /> colorful handmade crochet
            </motion.span>

            <h1 className="serif mt-6 max-w-[760px] text-6xl font-black leading-[.82] md:text-8xl xl:text-[8.7rem]">
              Cute Never Goes Out of Style.
            </h1>

            <p className="mt-7 max-w-xl text-base font-bold leading-relaxed text-[#5c5363] md:text-xl">
              A funky pastel crochet studio for plushies, bags, tops, patterns and custom handmade gifts that look straight out of Pinterest.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/collections"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-violet-500 px-8 py-4 text-lg font-black text-white shadow-xl shadow-pink-300/40 transition hover:-translate-y-1 hover:scale-105"
              >
                Shop Drops <ArrowRight />
              </Link>

              <Link
                to="/workshops"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#332b3a] bg-[#ffd56f] px-8 py-4 text-lg font-black text-[#332b3a] transition hover:-translate-y-1 hover:scale-105"
              >
                <Play fill="currentColor" /> Join Workshop
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative mx-auto h-[440px] w-full max-w-[680px] sm:h-[510px] lg:h-[560px]"
          >
            <motion.div
              animate={{ y: [0, 9, 0], rotate: [0, 1.2, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute right-0 top-8 h-[82%] w-[87%] rounded-[2.8rem] bg-[#a978ff]"
            />
            <motion.div
              animate={{ y: [0, -8, 0], rotate: [0, -1, 0] }}
              transition={{ duration: 4.5, repeat: Infinity }}
              className="absolute right-5 top-3 h-[82%] w-[87%] rounded-[2.8rem] bg-[#ffd56f]"
            />

            <motion.div
              whileHover={{ rotate: -1.5, scale: 1.02 }}
              className="absolute right-10 top-10 h-[78%] w-[86%] overflow-hidden rounded-[2.6rem] border-[8px] border-white bg-white shadow-2xl"
            >
              <img
                src={img.teddy}
                alt="Crochet teddy toy with colorful yarn"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pink-500/10 via-transparent to-transparent" />
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0], rotate: [-7, -4, -7] }}
              transition={{ duration: 3.8, repeat: Infinity }}
              className="absolute bottom-12 left-1 rounded-[1.7rem] border-4 border-[#332b3a] bg-white px-5 py-4 shadow-2xl sm:left-2 md:left-0"
            >
              <p className="text-sm font-black uppercase tracking-wide text-pink-500 sm:text-base">
                deer drop
              </p>
              <p className="serif text-2xl font-black leading-none sm:text-3xl">
                tiny hugs
              </p>
            </motion.div>

            <motion.div
              animate={{ rotate: [6, 10, 6], scale: [1, 1.08, 1] }}
              transition={{ duration: 2.6, repeat: Infinity }}
              className="absolute right-3 top-14 rounded-[1.6rem] bg-[#ffd56f] px-7 py-4 text-2xl font-black shadow-xl sm:right-0 sm:text-3xl"
            >
              -20%
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="overflow-hidden bg-[#332b3a] py-4 text-white">
  <div className="flex w-max animate-marquee whitespace-nowrap text-lg font-black uppercase tracking-widest md:text-xl">
    {Array.from({ length: 12 }).map((_, i) => (
      <span key={i} className="mx-8">
        Handmade    • Pastel Drops    • Custom Crochet    • DIY Kits    • Plushie Club •
      </span>
    ))}
  </div>
</section>

      <section className="relative px-4 py-14 md:px-6 md:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((s, i) => {
            const Icon = s.icon || Sparkles;
            return (
              <motion.div
                whileHover={{ y: -8, rotate: i % 2 ? 2 : -2, scale: 1.03 }}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                key={s.label}
                className={`rounded-[2rem] border-4 border-white p-5 text-center shadow-xl ${
                  i === 0 ? "bg-yellow-100" : i === 1 ? "bg-violet-100" : i === 2 ? "bg-pink-100" : "bg-emerald-100"
                }`}
              >
                <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-full bg-white/70 text-pink-500">
                  <Icon size={30} />
                </div>
                <p className="serif text-4xl font-black md:text-5xl">{s.value}</p>
                <p className="mt-1 text-sm font-black text-[#5c5363] md:text-base">{s.label}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="px-4 py-14 md:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            label="Pinterest Mood"
            title="Social-media ready crochet drops"
            text="Colorful layouts, sticker badges, playful cards and your real crochet imagery placed everywhere."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {collections.slice(0, 5).map((c, i) => (
              <CollectionTile key={c.title} item={c} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white/60 px-4 py-14 md:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <SectionTitle label="Best Sellers" title="Cute pieces people actually want" />
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-4">
            {products.slice(0, 8).map((p, i) => (
              <ProductCard key={p.name} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-14 md:px-6 md:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-4">
            {heroSlides.map((src, i) => (
              <motion.img
                key={src}
                whileHover={{ scale: 1.04, rotate: i % 2 ? 3 : -3 }}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                src={src}
                alt="Crochet collage"
                className={`h-52 w-full rounded-[2rem] border-4 border-white object-cover shadow-xl md:h-64 ${
                  i === 0 ? "col-span-2 h-72 md:h-80" : ""
                }`}
              />
            ))}
          </div>

          <motion.div
            whileHover={{ rotate: -1, scale: 1.02 }}
            className="rounded-[3rem] bg-pink-500 p-8 text-white shadow-2xl md:p-10"
          >
            <p className="font-black uppercase tracking-widest text-[#ffd56f]">
              <Wand2 className="mr-2 inline" /> made with love
            </p>
            <h2 className="serif mt-3 text-5xl font-black leading-none md:text-6xl">
              Not boring. Not basic. Very handmade.
            </h2>
            <p className="mt-6 text-lg font-semibold text-white/85">
              Every page feels like a crochet creator&apos;s Pinterest board:
              playful colors, big images, sticker labels and cozy shop vibes.
            </p>
            <Link
              to="/about"
              className="mt-8 inline-flex rounded-full bg-white px-8 py-4 font-black text-pink-500 transition hover:-translate-y-1"
            >
              Meet the maker
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="px-4 py-14 md:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            label="Gallery"
            title="A full crochet moodboard"
            text="A Pinterest-style visual wall using your uploaded images."
          />
          <ImageMosaic images={galleryImages.slice(0, 16)} />
        </div>
      </section>
    </>
  );
}
