"use client";

import { useMemo, useState } from "react";

const source = "https://www.motifsa.com.tr";
const categories = [
  { name: "Koltuk Takımları", count: "Modern yaşamın merkezinde", image: source + "/uploads/urunkategori/large/Motifsa_Koltuk_30x42_compressed_13_kopya.jpg", href: source + "/kategori-detay-Koltuk-Takimlari" },
  { name: "Köşe Takımları", count: "Birlikte geçirilen anlara", image: source + "/uploads/urunkategori/large/Motifsa_Koltuk_30x42_compressed_29_kopya.jpg", href: source + "/kategori-detay-Kose-Takimlari" },
  { name: "Kanepeler", count: "Konforun yalın yorumu", image: source + "/uploads/urunkategori/large/MOTIFSA_KOLTUK_MODELLERI_166.jpg", href: source + "/kategori-detay-Kanepeler" },
];
const products = [
  { name: "Gloria", type: "Koltuk Takımı" }, { name: "Madrid", type: "Koltuk Takımı" },
  { name: "Bugatti", type: "Koltuk Takımı" }, { name: "Nora", type: "Koltuk Takımı" },
  { name: "Venüs", type: "Koltuk Takımı" }, { name: "Diva", type: "Koltuk Takımı" },
  { name: "Majestic", type: "Köşe Takımı" }, { name: "Efes", type: "Köşe Takımı" },
  { name: "Bengü", type: "Köşe Takımı" }, { name: "Okyanus", type: "Köşe Takımı" },
  { name: "Beren", type: "Kanepe" }, { name: "Cemre", type: "Kanepe" },
];
const phone = "tel:+903822662266";
const whatsapp = "https://wa.me/903822662266";

function Mark() {
  return <a className="brand" href="#top" aria-label="Motifsa ana sayfa"><span className="brand-mark">M</span><span>MOTIFSA<small>MOBİLYA</small></span></a>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("Tümü");
  const filtered = useMemo(() => filter === "Tümü" ? products : products.filter(p => p.type === filter), [filter]);
  return (
    <main id="top">
      <div className="topline"><span>AKSARAY’DA ÜRETİM · TÜRKİYE’YE TASARIM</span><a href={phone}>0 382 266 22 66</a></div>
      <header className="header">
        <Mark />
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menüyü aç veya kapat">{menuOpen ? "✕" : "☰"}</button>
        <nav className={menuOpen ? "nav open" : "nav"} onClick={() => setMenuOpen(false)}>
          <a href="#koleksiyon">Koleksiyon</a><a href="#hikayemiz">Hikâyemiz</a><a href="#uretim">Üretim</a><a href="#iletisim">İletişim</a>
          <a className="nav-cta" href={whatsapp} target="_blank" rel="noreferrer">Bize ulaşın <span>↗</span></a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">MOTIFSA MOBİLYA · 1990’DAN BUGÜNE</p>
          <h1>Yaşam alanınıza<br/><em>karakter</em> katın.</h1>
          <p className="hero-desc">Özenle tasarlanan, ustalıkla üretilen mobilyalar. Her detayında konfor, her çizgisinde size ait bir yaşam.</p>
          <div className="hero-actions"><a className="button dark" href="#koleksiyon">Koleksiyonu keşfet <span>↗</span></a><a className="text-link" href="#hikayemiz">Motifsa’yı tanıyın <span>→</span></a></div>
          <div className="hero-note"><b>30+</b><span>yıllık üretim<br/>deneyimi</span><i></i><b>6.000 m²</b><span>entegre üretim<br/>alanı</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-image" role="img" aria-label="Motifsa mobilya koleksiyonundan koltuk görseli" />
          <div className="image-caption"><span>01 / KOLEKSİYON</span><b>Konforun yeni yorumu</b></div>
          <div className="round-stamp">MOTIFSA<br/>SINCE 1990</div>
        </div>
      </section>

      <section className="intro section" id="hikayemiz">
        <p className="eyebrow">BİZİM HİKÂYEMİZ</p>
        <div><h2>İyi tasarım,<br/><em>iyi hissettirir.</em></h2><p>Motifsa, mobilyayı yalnızca bir eşya değil; yaşamın paylaşıldığı, dinlenildiği ve hatıraların biriktiği alanların parçası olarak görür. Aksaray’daki üretim tesisimizde deneyimi, işçiliği ve çağdaş tasarımı bir araya getiriyoruz.</p><a className="text-link" href={source + "/sayfalar-Hakkimizda"} target="_blank" rel="noreferrer">Hikâyemizin devamı <span>↗</span></a></div>
      </section>

      <section className="collections section" id="koleksiyon">
        <div className="section-head"><div><p className="eyebrow">YAŞAM ALANINIZA GÖRE</p><h2>Koleksiyonlar</h2></div><p>Her ihtiyaca, her eve ve her ana<br/>uyum sağlayan tasarımlar.</p></div>
        <div className="category-grid">
          {categories.map((c, i) => <a className={"category-card cat-" + i} href={c.href} target="_blank" rel="noreferrer" key={c.name}>
            <div className="category-photo" style={{backgroundImage: "url('" + c.image + "')"}}><span className="category-number">0{i+1}</span><span className="circle-arrow">↗</span></div>
            <div className="category-meta"><div><h3>{c.name}</h3><p>{c.count}</p></div><span>Keşfet →</span></div>
          </a>)}
        </div>
      </section>

      <section className="products section">
        <div className="section-head"><div><p className="eyebrow">MOTIFSA SEÇKİSİ</p><h2>Öne çıkan modeller</h2></div><a className="text-link" href={source + "/kategori-detay-Koltuk-Takimlari"} target="_blank" rel="noreferrer">Tüm ürünleri gör ↗</a></div>
        <div className="filters">{["Tümü", "Koltuk Takımı", "Köşe Takımı", "Kanepe"].map(f => <button key={f} onClick={() => setFilter(f)} className={filter === f ? "active" : ""}>{f}</button>)}</div>
        <div className="product-grid">{filtered.map((p, i) => <a className="product-card" key={p.name} href={p.type === "Köşe Takımı" ? source + "/kategori-detay-Kose-Takimlari" : p.type === "Kanepe" ? source + "/kategori-detay-Kanepeler" : source + "/kategori-detay-Koltuk-Takimlari"} target="_blank" rel="noreferrer">
          <div className={"product-art art-" + (i % 4)}><span className="product-index">{String(i+1).padStart(2,"0")}</span><span className="product-plus">↗</span><div className="art-sofa"><i/><b/><span/></div></div>
          <div className="product-info"><div><h3>{p.name}</h3><p>{p.type}</p></div><span>İncele ↗</span></div>
        </a>)}</div>
        <p className="product-footnote">Model fotoğrafları ve ürün detayları için katalog sayfasını inceleyebilirsiniz.</p>
        <a className="button outline" href={source + "/katalog.pdf"} target="_blank" rel="noreferrer">E-kataloğu görüntüle <span>↗</span></a>
      </section>

      <section className="craft" id="uretim"><div className="craft-image"></div><div className="craft-copy"><p className="eyebrow">TASARIMDAN ÜRETİME</p><h2>Ustalığın izinde,<br/><em>geleceğe dönük.</em></h2><p>Aksaray Organize Sanayi Bölgesi’ndeki 6.000 m² kapalı alana sahip entegre tesisimizde; kanepe, yatak, baza ve oturma gruplarını deneyimli ekibimizle üretiyoruz.</p><div className="craft-stat"><b>6.000 m²</b><span>kapalı üretim alanı</span></div><a className="button light" href={source + "/sayfalar-Hakkimizda"} target="_blank" rel="noreferrer">Üretim yaklaşımımız <span>↗</span></a></div></section>

      <section className="contact section" id="iletisim"><div><p className="eyebrow">BİZİMLE İLETİŞİME GEÇİN</p><h2>Yeni yaşam alanınız<br/><em>burada başlıyor.</em></h2></div><div className="contact-side"><p>Ürünlerimiz, bayilik ve iş birlikleri hakkında bilgi almak için bize ulaşın.</p><a className="button dark" href={whatsapp} target="_blank" rel="noreferrer">WhatsApp’tan yazın <span>↗</span></a><a className="contact-phone" href={phone}>0 382 266 22 66</a><a href="mailto:info@motifsa.com.tr">info@motifsa.com.tr</a></div></section>

      <footer className="footer"><div className="footer-top"><Mark/><p>Yaşam alanınıza değer katan<br/>tasarımlar.</p><a href="#top" className="back-top">Yukarı çık ↑</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Motifsa Mobilya. Tüm hakları saklıdır.</span><span>Adana Karayolu üzeri 17. Km, OSB, Aksaray / Türkiye</span><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram ↗</a></div></footer>
      <a className="mobile-whatsapp" href={whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp ile iletişim">✆</a>
    </main>
  );
}
