import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, products, getCategory } from "../../data/products";

export function generateStaticParams() {
  return categories.map(category => ({ slug: category.slug }));
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  const items = products.filter(product => product.category === category.name);
  return (
    <main className="inner-page">
      <header className="inner-header">
        <Link className="brand" href="/"><span className="brand-mark">M</span><span>MOTIFSA<small>MOBİLYA</small></span></Link>
        <nav><Link href="/">Ana sayfa</Link><Link href="/#koleksiyon">Koleksiyonlar</Link><Link href="/#iletisim">İletişim</Link></nav>
      </header>
      <section className="inner-hero"><p className="eyebrow">MOTIFSA KOLEKSİYONU</p><h1>{category.name}</h1><p>{category.description}</p><Link className="text-link" href="/">← Ana sayfaya dön</Link></section>
      <section className="inner-products"><div className="inner-grid">{items.map((product, index) => (
        <Link className="inner-product" href={"/urun/" + product.slug} key={product.slug}>
          <div className="inner-product-image"><span>{String(index + 1).padStart(2,"0")}</span><b>MOTIFSA</b><small>ÜRÜN GÖRSELİ</small></div>
          <div className="inner-product-meta"><div><h2>{product.name}</h2><p>{product.category} · {product.color}</p></div><span>İncele ↗</span></div>
        </Link>
      ))}</div></section>
      <footer className="inner-footer"><p>Ürün detayları ve bayilik bilgisi için</p><a href="https://wa.me/903822662266">WhatsApp ile iletişim ↗</a><Link href="/">Motifsa ana sayfa</Link></footer>
    </main>
  );
}
