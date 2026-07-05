import PageHero from '../components/PageHero';
import { ImageMosaic, PatternCard, SectionTitle } from '../components/Cards';
import { galleryImages, img, patternCards } from '../data/site';

export default function Patterns() {
  return (
    <>
      <PageHero badge="PDF downloads" title="DIY patterns with cute energy" text="Beginner-friendly crochet guides, printable checklists and pastel project cards." image={img.grannyPink} />
      <section className="px-4 py-16 md:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionTitle label="Start creating" title="Pick a pattern, grab yarn, make magic" />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">{patternCards.map((c, i) => <PatternCard key={c.title} card={c} index={i} />)}</div>
        </div>
      </section>
      <section className="px-4 py-16 md:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionTitle label="Pattern inspo" title="Projects your customers can imagine making" />
          <ImageMosaic images={galleryImages.slice(5, 17)} />
        </div>
      </section>
    </>
  );
}
