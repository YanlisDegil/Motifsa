import Link from "next/link";

export default function VisionPage() {
  return <main className="inner-page"><header className="inner-header"><Link className="brand" href="/"><span className="brand-mark">M</span><span>MOTIFSA<small>MOBİLYA</small></span></Link><nav><Link href="/">Ana sayfa</Link><Link href="/kurumsal">Hakkımızda</Link><Link href="/katalog">Katalog</Link><Link href="/iletisim">İletişim</Link></nav></header><section className="inner-hero"><p className="eyebrow">MOTIFSA MOBİLYA</p><h1>Vizyonumuz</h1><p>Mobilya tasarımı ve üretiminde güvenilirliği, kalite anlayışını ve gelişime açık üretim yaklaşımını sürekli ileri taşımak; farklı yaşam alanlarının ihtiyaçlarına cevap veren koleksiyonlarla daha fazla kullanıcıya ulaşmak.</p><Link className="text-link" href="/kurumsal">← Kurumsal sayfaya dön</Link></section><footer className="inner-footer"><Link href="/kurumsal/misyonumuz">Misyonumuz →</Link><Link href="/iletisim">İletişim</Link></footer></main>;
}
