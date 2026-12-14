import Link from "next/link";

export default function ContactPage() {
  return <main className="inner-page">
    <header className="inner-header"><Link className="brand" href="/"><span className="brand-mark">M</span><span>MOTIFSA<small>MOBİLYA</small></span></Link><nav><Link href="/">Ana sayfa</Link><Link href="/katalog">Katalog</Link><Link href="/kurumsal">Kurumsal</Link></nav></header>
    <section className="inner-hero"><p className="eyebrow">MOTIFSA MOBİLYA</p><h1>İletişim</h1><p>Ürünler, renk ve kumaş seçenekleri, bayilik ve iş birlikleri hakkında bilgi almak için satış ekibimizle iletişime geçin.</p></section>
    <section className="inner-products"><div className="inner-grid">
      <article className="inner-product"><div className="inner-product-meta"><div><h2>Telefon</h2><p>Hafta içi iletişim</p></div></div><a href="tel:+903822662266">0 382 266 22 66</a></article>
      <article className="inner-product"><div className="inner-product-meta"><div><h2>E-posta</h2><p>Genel bilgi ve talepler</p></div></div><a href="mailto:info@motifsa.com.tr">info@motifsa.com.tr</a></article>
      <article className="inner-product"><div className="inner-product-meta"><div><h2>WhatsApp</h2><p>Ürün hakkında hızlı bilgi</p></div></div><a href="https://wa.me/903822662266">WhatsApp üzerinden yazın ↗</a></article>
      <article className="inner-product"><div className="inner-product-meta"><div><h2>Adres</h2><p>Adana Karayolu üzeri 17. Km, OSB, Recep Tayyip Erdoğan Bulvarı, 2. Cadde, No: 26, Aksaray, Türkiye</p></div></div><a href="https://www.google.com/maps/search/?api=1&query=Motifsa+Mobilya+Aksaray" target="_blank" rel="noreferrer">Haritada görüntüle ↗</a></article>
    </div></section>
    <footer className="inner-footer"><Link href="/">Motifsa ana sayfa</Link><Link href="/katalog">Koleksiyonları keşfet</Link></footer>
  </main>;
}
