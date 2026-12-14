import Link from "next/link";
import { notFound } from "next/navigation";
import { products, getProduct } from "../../data/products";

export function generateStaticParams() {
  return products.map(product => ({ slug: product.slug }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const categorySlug = product.category === "Koltuk Takımları" ? "koltuk-takimlari" : product.category === "Köşe Takımları" ? "kose-takimlari" : "yatak-setleri";
  return (
    <main className="inner-page">
      <header className="inner-header">
        <Link className="brand" href="/"><span className="brand-mark">M</span><span>MOTIFSA<small>MOBİLYA</small></span></Link>
        <nav><Link href="/">Ana sayfa</Link><Link href={"/koleksiyon/" + categorySlug}>{product.category}</Link><Link href="/#iletisim">İletişim</Link></nav>
      </header>
      <section className="product-detail">
        <div className="detail-image"><span>MOTIFSA COLLECTION</span><b>{product.name}</b><small>ÜRÜN FOTOĞRAFI</small></div>
        <div className="detail-copy"><p className="eyebrow">{product.category}</p><h1>{product.name}</h1><p>{product.description}</p><p className="detail-note">Katalog renk seçeneği: <strong>{product.color}</strong></p><p className="detail-note">Ürün fotoğrafları, ölçüler ve kumaş seçenekleri için satış ekibimizle iletişime geçin.</p><a className="button dark" href={"https://wa.me/903822662266?text=" + encodeURIComponent(product.name + " modeli hakkında bilgi almak istiyorum.")}>Bu model hakkında bilgi al ↗</a><Link className="text-link" href={"/koleksiyon/" + categorySlug}>← {product.category} koleksiyonuna dön</Link></div>
      </section>
      <footer className="inner-footer"><Link href="/">Motifsa ana sayfa</Link><a href="tel:+903822662266">0 382 266 22 66</a><a href="mailto:info@motifsa.com.tr">info@motifsa.com.tr</a></footer>
    </main>
  );
}
