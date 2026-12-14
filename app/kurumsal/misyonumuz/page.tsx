import Link from "next/link";

export default function MissionPage() {
  return <main className="inner-page"><header className="inner-header"><Link className="brand" href="/"><span className="brand-mark">M</span><span>MOTIFSA<small>MOBİLYA</small></span></Link><nav><Link href="/">Ana sayfa</Link><Link href="/kurumsal">Hakkımızda</Link><Link href="/katalog">Katalog</Link><Link href="/iletisim">İletişim</Link></nav></header><section className="inner-hero"><p className="eyebrow">MOTIFSA MOBİLYA</p><h1>Misyonumuz</h1><p>Yaşam alanlarına değer katan, konforu ve işlevselliği tasarımla buluşturan mobilyalar üretmek. Üretim deneyimimizi özenli işçilik, ürün kalitesi ve müşteri beklentilerine duyarlı bir yaklaşımla bir araya getirmek.</p><Link className="text-link" href="/kurumsal">← Kurumsal sayfaya dön</Link></section><footer className="inner-footer"><Link href="/kurumsal/vizyonumuz">Vizyonumuz →</Link><Link href="/iletisim">İletişim</Link></footer></main>;
}
