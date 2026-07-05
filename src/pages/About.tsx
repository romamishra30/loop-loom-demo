import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { ImageMosaic, SectionTitle } from '../components/Cards';
import { galleryImages, img, stats } from '../data/site';

export default function About() {
  return (
    <>
      <PageHero badge="our story" title="A crochet studio made for the colorful internet" text="Loop & Loom blends slow handmade craft with playful Gen-Z visuals, cozy textures and custom pieces." image={img.workspace} />
      <section className="px-4 py-16 md:px-6">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div className="relative">
            <img src={img.cozyDesk} alt="Crochet workspace" className="h-[520px] w-full rounded-[3rem] border-[8px] border-white object-cover shadow-2xl" />
            <img src={img.yarnPastel} alt="Pastel yarn" className="absolute -bottom-10 right-6 h-48 w-56 rotate-6 rounded-[2rem] border-[6px] border-white object-cover shadow-xl" />
          </div>
          <div className="rounded-[3rem] bg-[#ffd56f] p-8 shadow-2xl md:p-10">
            <p className="font-black uppercase tracking-[0.25em] text-pink-500">slow fashion, loud visuals</p>
            <h2 className="serif mt-4 text-5xl font-black leading-none md:text-6xl">Handmade, but make it scroll-stopping.</h2>
            <p className="mt-6 text-lg font-bold leading-relaxed text-[#5c5363]">The brand is designed like a Pinterest board: colorful product photos, handwritten-style stickers, craft textures, rounded cards and playful movement. Perfect for a demo website that shows small businesses what a modern handmade shop could look like.</p>
            <Link to="/contact" className="mt-8 inline-flex rounded-full bg-pink-500 px-8 py-4 font-black text-white">Start custom order</Link>
          </div>
        </div>
      </section>
      <section className="px-4 py-16 md:px-6"><div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 md:grid-cols-4">{stats.map((s, i) => <div key={s.label} className={`rounded-[2rem] border-4 border-white p-6 text-center shadow-xl ${i % 2 ? 'bg-violet-200' : 'bg-pink-200'}`}><p className="serif text-5xl font-black">{s.value}</p><p className="font-black text-[#5c5363]">{s.label}</p></div>)}</div></section>
      <section className="px-4 py-16 md:px-6"><div className="mx-auto max-w-7xl"><SectionTitle label="behind the stitches" title="Craft room visuals" /><ImageMosaic images={galleryImages.slice(0, 12)} /></div></section>
    </>
  );
}
