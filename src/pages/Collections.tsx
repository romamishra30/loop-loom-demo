import PageHero from '../components/PageHero';
import { CollectionTile, ProductCard, SectionTitle } from '../components/Cards';
import { collections, img, products } from '../data/site';

export default function Collections() {
  return (
    <>
      <PageHero badge="shop drops" title="Collections with color, texture and cute chaos" text="Bags, plushies, cardigans, decor and crochet gifts built for scroll-stopping product pages." image={img.bagColor} />
      <section className="px-4 py-16 md:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionTitle label="Shop by mood" title="Pick your handmade vibe" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">{collections.map((c, i) => <CollectionTile key={c.title} item={c} index={i} />)}</div>
        </div>
      </section>
      <section className="bg-white/50 px-4 py-16 md:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionTitle label="Product cards" title="Ready for pre-order" text="All buttons take customers to Contact so they can request a custom piece." />
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-4">{products.map((p, i) => <ProductCard key={p.name} product={p} index={i} />)}</div>
        </div>
      </section>
    </>
  );
}
