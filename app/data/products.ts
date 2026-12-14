export type ProductCategory = "Koltuk Takımları" | "Köşe Takımları" | "Kanepeler";

export type Product = {
  name: string;
  slug: string;
  category: ProductCategory;
  description: string;
  image: string | null;
};

export const categories = [
  { name: "Koltuk Takımları", slug: "koltuk-takimlari", description: "Motifsa koltuk takımı koleksiyonu." },
  { name: "Köşe Takımları", slug: "kose-takimlari", description: "Motifsa köşe takımı koleksiyonu." },
  { name: "Kanepeler", slug: "kanepeler", description: "Motifsa kanepe koleksiyonu." },
] as const;

const sofaNames = ["Gloria","Bugatti","Asus","Madrid","Nora","Venüs","Efes","Side","Diva","Kapodakya","Okyanus","Almira","Melisa","Oskar","Lifos","Zambak","Defne","Bengü","Armoni","Manavgat","Şehrazat","Siesta","Beren","Cemre","Ebru","Yaprak","Nova","Meriç"];
const cornerNames = ["Majestic","Efes","Bengü","Kapodakya","Oskar","Okyanus"];
const couchNames = ["Beren","Cemre","Defne","Nova","Okyanus","Diva","Armoni","Manavgat","Yaprak","Melisa","Almira","Lifos","Siesta","Ebru","Oskar","Bengü","Zambak","Şehrazat","Meriç"];

const slugify = (value: string) => value.toLocaleLowerCase("tr-TR")
  .replaceAll("ı","i").replaceAll("ş","s").replaceAll("ğ","g")
  .replaceAll("ü","u").replaceAll("ö","o").replaceAll("ç","c")
  .replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");

export const products: Product[] = [
  ...sofaNames.map(name => ({ name, slug: slugify(name), category: "Koltuk Takımları" as const, description: name + " koltuk takımı. Kumaş, ölçü ve renk seçenekleri için Motifsa satış ekibinden bilgi alabilirsiniz.", image: null })),
  ...cornerNames.map(name => ({ name, slug: slugify(name) + "-kose", category: "Köşe Takımları" as const, description: name + " köşe takımı. Kumaş, ölçü ve renk seçenekleri için Motifsa satış ekibinden bilgi alabilirsiniz.", image: null })),
  ...couchNames.map(name => ({ name, slug: slugify(name) + "-kanepe", category: "Kanepeler" as const, description: name + " kanepe modeli. Kumaş, ölçü ve renk seçenekleri için Motifsa satış ekibinden bilgi alabilirsiniz.", image: null })),
];

export const getProduct = (slug: string) => products.find(product => product.slug === slug);
export const getCategory = (slug: string) => categories.find(category => category.slug === slug);
