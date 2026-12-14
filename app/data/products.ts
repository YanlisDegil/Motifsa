export type ProductCategory = "Koltuk Takımları" | "Köşe Takımları" | "Yatak Setleri";

export type Product = {
  name: string;
  slug: string;
  category: ProductCategory;
  color: string;
  description: string;
  image: string | null;
};

export const categories = [
  { name: "Koltuk Takımları", slug: "koltuk-takimlari", description: "Modern, chester ve klasik oturma grupları.", count: 50 },
  { name: "Köşe Takımları", slug: "kose-takimlari", description: "L tipi ve modüler köşe koltuk takımları.", count: 6 },
  { name: "Yatak Setleri", slug: "yatak-setleri", description: "Başlık, baza ve yatak takımları.", count: 20 },
] as const;

const sofaVariants: [string,string][] = [
["Zambak","Krem / Bordo"],["Zambak","Krem / Vizon"],
["Lifos","Bordo / Krem"],["Lifos","Gri / Mavi"],
["Oskar","Hardal / Antrasit"],["Oskar","Pudra / Gül Kurusu"],
["Melisa","Gül Kurusu / Krem"],["Melisa","Turkuaz / Mavi"],
["Almira","Zümrüt Yeşili / Antrasit"],["Almira","Açık Gri / Siyah"],
["Nora","Gül Kurusu / Antrasit"],["Nora","Beyaz / Siyah"],
["Kapadokya","Beyaz / Siyah"],["Kapadokya","Kiremit-Kırmızı / Gri"],
["Diva","Zümrüt Yeşili / Beyaz"],["Diva","Kiremit-Turuncu / Krem"],
["Okyanus","Gül Kurusu / Krem"],["Okyanus","Beyaz / Antrasit"],
["Defne","Krem / Kiremit"],["Defne","Pudra / Gül Kurusu"],
["Bengü","Hardal / Yeşil"],["Bengü","Mavi"],
["Armoni","Krem / Kahve"],["Armoni","Vizon / Bej"],
["Manavgat","Gül Kurusu / Mavi"],["Manavgat","Krem / Bordo"],
["Şehrazat","Mavi / Krem"],["Şehrazat","Krem / Vizon"],
["Siesta","Krem / Bej"],["Siesta","Antrasit / Gri"],
["Beren","Siyah / Açık Gri"],["Beren","Vizon / Bej"],
["Cemre","Krem / Antrasit"],["Cemre","Kahve / Krem"],
["Zümrüt","Krem / Beyaz"],["Zümrüt","Saks Mavisi / Antrasit"],
["Yaprak","Kiremit / Haki Yeşil"],["Yaprak","Pudra / Taba"],
["Nova","Gri / Antrasit"],["Nova","Vizon / Pudra"],
["Meriç","Gül Kurusu / Mürdüm"],["Meriç","Petrol Mavisi"],
["Gloria","Siyah / Gold Detay"],["Madrid","Kiremit / Krem"],
["Asus","Siyah / Açık Gri"],["Side","Açık Gri"],
["Efes","Lacivert / Buz Mavisi"],["Venüs","Zümrüt Yeşili / Antrasit"],
["Nora","Antrasit / Açık Gri"],["Bugatti","Antrasit / Gri"],
];

const cornerVariants: [string,string][] = [
["Kapadokya","Antrasit / Kırmızı Kırlent"],["Bengü","Füme / Gri"],
["Oskar","Bordo"],["Okyanus","Gül Kurusu"],
["Efes","Saks Mavisi"],["Majestic","Antrasit / Gold Baza"],
];

const bedVariants: [string,string][] = [
["Yakut","Siyah / Gold Çerçeve"],["Serra","Bej / Kapitone Başlık"],
["Venedik","Siyah / Gold Detay"],["Lina","Antrasit / Oymalı Başlık"],
["Roma","Antrasit / Gold Çerçeve"],["Alize","Vizon / Tam Kapitone"],
["Venüs","Krem / Gold Detay"],["Tesla","Krem / Kahve Biye"],
["Paris","Buz Mavisi / Beyaz"],["Milano","Kahve / Krem"],
["Porto","Antrasit / Kare Kapitone"],["Barselona","Krem / Kahve Çerçeve"],
["King","Füme / Geometrik Başlık"],["Royal","Taba / Dikey Dilimli"],
["Lotus","Antrasit / Kulaklı Başlık"],["Pırlanta","Bej / Petek Desen"],
["Zümrüt","Zümrüt Yeşili"],["Alyans","Sütlü Kahve"],
["Marina","Krem / Bej"],["Hayal","Hardal Sarısı (Tek Kişilik)"],
];

const slugify = (value: string) => value.toLocaleLowerCase("tr-TR")
  .replaceAll("ı","i").replaceAll("ş","s").replaceAll("ğ","g")
  .replaceAll("ü","u").replaceAll("ö","o").replaceAll("ç","c")
  .replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");

const makeProducts = (items: [string,string][], category: ProductCategory, suffix: string): Product[] =>
  items.map(([name,color], index) => ({
    name, color, category,
    slug: slugify(name) + "-" + slugify(color) + "-" + suffix + "-" + (index + 1),
    description: name + " " + (category === "Yatak Setleri" ? "yatak seti" : category === "Köşe Takımları" ? "köşe takımı" : "koltuk takımı") + ". Katalog rengi: " + color + ". Ölçü, kumaş ve sipariş bilgisi için Motifsa satış ekibiyle iletişime geçin.",
    image: null,
  }));

export const products: Product[] = [
  ...makeProducts(sofaVariants, "Koltuk Takımları", "koltuk"),
  ...makeProducts(cornerVariants, "Köşe Takımları", "kose"),
  ...makeProducts(bedVariants, "Yatak Setleri", "yatak"),
];

export const getProduct = (slug: string) => products.find(product => product.slug === slug);
export const getCategory = (slug: string) => categories.find(category => category.slug === slug);
