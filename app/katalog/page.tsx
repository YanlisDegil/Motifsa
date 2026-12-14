import Link from "next/link";
import { categories } from "../data/products";

export default function CatalogPage() {
  return <main className="inner-page">
    <header className="inner-header"><Link className="brand" href="/"><span className="brand-mark">M</span><span>MOTIFSA<small>MOBİLYA</small></span></Link><nav><Link href="/">Ana sayfa</Link><Link href="/kurumsal">Kurumsal</Link><Link href="/iletisim">İletişim</Link></nav></header>
    <section className="inner-hero"><p className="eyebrow">MOTIFSA MOBİLYA · ÜRÜN KATALOĞU</p><h1>Tüm koleksiyonlar</h1><p>Koltuk takımlarından köşe takımlarına, yatak setlerinden farklı renk seçeneklerine kadar katalogdaki koleksiyonları keşfedin.</p></section>
    <section className="inner-products"><div className="inner-grid">{categories.map((category,index)=><Link className="inner-product" href={"/koleksiyon/"+category.slug} key={category.slug}><div className="inner-product-image"><span>0{index+1}</span><b>MOTIFSA</b><small>{category.count} ÜRÜN / VARYASYON</small></div><div className="inner-product-meta"><div><h2>{category.name}</h2><p>{category.description}</p></div><span>İncele ↗</span></div></Link>)}</div></section>
    <footer className="inner-footer"><Link href="/">Motifsa ana sayfa</Link><Link href="/iletisim">Satış ekibine ulaşın ↗</Link></footer>
  </main>;
}
