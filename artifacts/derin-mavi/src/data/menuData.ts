export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  isSpecial?: boolean;
  tags?: string[];
};

export type MenuCategory = {
  id: string;
  name: string;
  items: MenuItem[];
};

export const chefRecommendations: MenuItem[] = [
  { id: "chef-1", name: "Levrek Carpaccio", description: "İnce dilim levrek, limon, kapari ve zeytinyağı ile", price: 185 },
  { id: "chef-2", name: "Karides Güveç", description: "Tereyağlı sos, domates ve fesleğen ile güveçte karides", price: 195 },
  { id: "chef-3", name: "Deniz Mahsülleri Güveci", description: "Karides, kalamar, midye ve balık, domates soslu güveç", price: 340 },
];

export const menuData: MenuCategory[] = [
  {
    id: "soguk-mezeler",
    name: "Soğuk Mezeler",
    items: [
      { id: "sm-1", name: "Levrek Carpaccio", description: "İnce dilim levrek, limon, kapari ve zeytinyağı ile", price: 185 },
      { id: "sm-2", name: "Ahtapot Salatası", description: "Izgara ahtapot, kırmızı biber, maydanoz ve limonlu sos", price: 195 },
      { id: "sm-3", name: "Deniz Ürünleri Kokteyli", description: "Karides, ahtapot ve midye, avokado sos ile", price: 220 },
      { id: "sm-4", name: "Tarama", description: "El yapımı balık yumurtası ezmesi, taze ekmek ile", price: 95 },
      { id: "sm-5", name: "Haydari", description: "Süzme yoğurt, sarımsak ve dereotu ile", price: 75, tags: ["vegetarian"] },
      { id: "sm-6", name: "Semizotu Salatası", description: "Taze semizotu, ceviz, nar ekşisi", price: 85, tags: ["vegetarian"] },
    ]
  },
  {
    id: "ara-sicaklar",
    name: "Ara Sıcaklar",
    items: [
      { id: "as-1", name: "Kalamar Tava", description: "Çıtır kalamar, limon ve tartar sos ile", price: 165 },
      { id: "as-2", name: "Karides Güveç", description: "Tereyağlı sos, domates ve fesleğen ile güveçte karides", price: 195 },
      { id: "as-3", name: "Midye Tava", description: "Altın sarısı midye, tartar sos ile", price: 145 },
      { id: "as-4", name: "Balık Köftesi", description: "Levrek köftesi, özel sos ile", price: 155 },
      { id: "as-5", name: "Hamsi Tava", description: "Karadeniz hamsisi, mısır unu kaplama", price: 125 },
      { id: "as-6", name: "Ahtapot Izgara", description: "Zeytinyağı ve limonla marine edilmiş taze ahtapot", price: 185 },
    ]
  },
  {
    id: "ana-yemekler",
    name: "Ana Yemekler",
    items: [
      { id: "ay-1", name: "Bugün: Lüfer Izgara", description: "Taze yakalanmış lüfer, özel marinasyon ve mevsim sebzeleri ile", price: 320, isSpecial: true },
      { id: "ay-2", name: "Lagos Şiş", description: "Özel baharatlarla marine lagos, ızgara sebzeler ve pilav ile", price: 285 },
      { id: "ay-3", name: "Levrek Fırın", description: "Domates, soğan ve zeytinyağı ile fırında levrek", price: 295 },
      { id: "ay-4", name: "Çupra Izgara", description: "Taze çupra, ızgara sebzeler ve pilav ile", price: 275 },
      { id: "ay-5", name: "Somon Teriyaki", description: "Tatlı soya marinadında somon fileto, pirinç ve buharda brokoli", price: 310 },
      { id: "ay-6", name: "Deniz Mahsülleri Güveci", description: "Karides, kalamar, midye ve balık, domates soslu güveç", price: 340 },
      { id: "ay-7", name: "Alabalık Kağıtta", description: "Kağıtta pişirilmiş alabalık, limon ve dereotu", price: 245 },
    ]
  },
  {
    id: "tatlilar",
    name: "Tatlılar",
    items: [
      { id: "t-1", name: "Dondurma Tabağı", description: "El yapımı vanilyalı ve çilekli dondurma", price: 95 },
      { id: "t-2", name: "Profiterol", description: "Çikolatalı sos ile profiterol", price: 115 },
      { id: "t-3", name: "Künefe", description: "Antep fıstıklı künefe, dondurma ile", price: 135 },
      { id: "t-4", name: "Sütlaç", description: "Fırında sütlaç, tarçın ile", price: 85 },
      { id: "t-5", name: "Panna Cotta", description: "Mango soslu panna cotta", price: 105 },
    ]
  },
  {
    id: "icecekler",
    name: "İçecekler",
    items: [
      { id: "i-1", name: "Ayran", description: "Ev yapımı taze ayran", price: 35 },
      { id: "i-2", name: "Limonata", description: "Taze sıkılmış limonata", price: 65 },
      { id: "i-3", name: "Çay", description: "Demlik çay", price: 25 },
      { id: "i-4", name: "Türk Kahvesi", description: "Geleneksel Türk kahvesi", price: 45 },
      { id: "i-5", name: "Soğuk Kahve", description: "Sütlü soğuk kahve", price: 75 },
      { id: "i-6", name: "Maden Suyu", description: "Soda veya maden suyu", price: 30 },
      { id: "i-7", name: "Meyveli Soda", description: "Çeşit meyveli soda", price: 45 },
    ]
  }
];
