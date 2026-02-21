import { WaterBrand } from "@/types/water";

export const brands: WaterBrand[] = [
  {
    id: 1, brandName: "Evian", productName: "Evian Natural Spring Water",
    country: "France", sourceType: "Spring", sourceLocation: "Évian-les-Bains, French Alps",
    pH: 7.2, tds: 345, minerals: { calcium: 80, magnesium: 26, sodium: 6.5, potassium: 1, bicarbonate: 360, silica: 15, sulfate: 14, chloride: 10, fluoride: 0, nitrate: 3.8 },
    carbonation: "Still", bottleSizes: [330, 500, 750, 1000, 1500], bottleMaterial: ["PET", "Glass"],
    priceUsd500ml: 2.5, availableInThailand: true, website: "evian.com",
    notes: "15 year natural filtration through glacial sand"
  },
  {
    id: 2, brandName: "FIJI", productName: "FIJI Natural Artesian Water",
    country: "Fiji", sourceType: "Artesian", sourceLocation: "Yaqara Valley, Viti Levu",
    pH: 7.7, tds: 210, minerals: { calcium: 19, magnesium: 14, sodium: 18, potassium: 5, bicarbonate: 160, silica: 96, sulfate: 1, chloride: 10, fluoride: 0.24, nitrate: 0 },
    carbonation: "Still", bottleSizes: [330, 500, 700, 1000, 1500], bottleMaterial: ["PET"],
    priceUsd500ml: 2.8, availableInThailand: true, website: "fijiwater.com",
    notes: "High silica content for soft mouthfeel"
  },
  {
    id: 3, brandName: "Voss", productName: "Voss Artesian Water",
    country: "Norway", sourceType: "Artesian", sourceLocation: "Iveland, Southern Norway",
    pH: 6.0, tds: 44, minerals: { calcium: 2.7, magnesium: 0.6, sodium: 3, potassium: 0, bicarbonate: 20, silica: 0, sulfate: 0, chloride: 3.8, fluoride: 0.1, nitrate: 0 },
    carbonation: "Still", bottleSizes: [375, 500, 800], bottleMaterial: ["Glass", "PET"],
    priceUsd500ml: 3.0, availableInThailand: true, website: "vosswater.com",
    notes: "Very low mineral content, ultra-pure"
  },
  {
    id: 4, brandName: "San Pellegrino", productName: "S.Pellegrino Sparkling Natural Mineral Water",
    country: "Italy", sourceType: "Mineral", sourceLocation: "San Pellegrino Terme, Bergamo",
    pH: 5.7, tds: 960, minerals: { calcium: 160, magnesium: 50, sodium: 31, potassium: 2, bicarbonate: 240, silica: 8, sulfate: 420, chloride: 55, fluoride: 0.5, nitrate: 0.8 },
    carbonation: "Sparkling", bottleSizes: [250, 500, 750, 1000], bottleMaterial: ["Glass", "PET"],
    priceUsd500ml: 2.2, availableInThailand: true, website: "sanpellegrino.com",
    notes: "30-year journey through dolomite rock, carbonation added"
  },
  {
    id: 5, brandName: "Perrier", productName: "Perrier Sparkling Natural Mineral Water",
    country: "France", sourceType: "Mineral", sourceLocation: "Vergèze, Gard",
    pH: 6.0, tds: 450, minerals: { calcium: 160, magnesium: 4, sodium: 9.5, potassium: 0, bicarbonate: 430, silica: 0, sulfate: 33, chloride: 22, fluoride: 0.1, nitrate: 2 },
    carbonation: "Sparkling", bottleSizes: [200, 250, 330, 500, 750, 1000], bottleMaterial: ["Glass", "PET", "Can"],
    priceUsd500ml: 2.0, availableInThailand: true, website: "perrier.com",
    notes: "Naturally carbonated source, CO2 re-added at bottling"
  },
  {
    id: 6, brandName: "Gerolsteiner", productName: "Gerolsteiner Sparkling Mineral Water",
    country: "Germany", sourceType: "Mineral", sourceLocation: "Volcanic Eifel, Gerolstein",
    pH: 5.9, tds: 2500, minerals: { calcium: 348, magnesium: 108, sodium: 118, potassium: 11, bicarbonate: 1816, silica: 0, sulfate: 38, chloride: 40, fluoride: 0.2, nitrate: 0 },
    carbonation: "Sparkling", bottleSizes: [330, 500, 750, 1000], bottleMaterial: ["Glass", "PET"],
    priceUsd500ml: 2.5, availableInThailand: false, website: "gerolsteiner.com",
    notes: "Highest mineral content, volcanic origin"
  },
  {
    id: 7, brandName: "Acqua Panna", productName: "Acqua Panna Natural Spring Water",
    country: "Italy", sourceType: "Spring", sourceLocation: "Scarperia, Tuscany Apennines",
    pH: 8.0, tds: 150, minerals: { calcium: 32, magnesium: 6.5, sodium: 6.6, potassium: 0.8, bicarbonate: 106, silica: 7, sulfate: 22, chloride: 8, fluoride: 0, nitrate: 2.9 },
    carbonation: "Still", bottleSizes: [250, 500, 750, 1000], bottleMaterial: ["Glass", "PET"],
    priceUsd500ml: 2.3, availableInThailand: true, website: "acquapanna.com",
    notes: "14-year natural filtration, Medici family heritage"
  },
  {
    id: 8, brandName: "Icelandic Glacial", productName: "Icelandic Glacial Natural Spring Water",
    country: "Iceland", sourceType: "Spring", sourceLocation: "Ölfus Spring, Southwest Iceland",
    pH: 8.4, tds: 62, minerals: { calcium: 6, magnesium: 2, sodium: 12, potassium: 0.6, bicarbonate: 28, silica: 0, sulfate: 3.4, chloride: 13, fluoride: 0, nitrate: 0.3 },
    carbonation: "Still", bottleSizes: [330, 500, 750, 1000, 1500], bottleMaterial: ["PET", "Glass", "Can"],
    priceUsd500ml: 2.6, availableInThailand: true, website: "icelandicglacial.com",
    notes: "Naturally alkaline, 5000 years lava rock filtration"
  },
  {
    id: 9, brandName: "Singha", productName: "Singha Drinking Water",
    country: "Thailand", sourceType: "Purified", sourceLocation: "Ayutthaya Province",
    pH: 7.0, tds: 50, minerals: { calcium: 0, magnesium: 0, sodium: 0, potassium: 0, bicarbonate: 0, silica: 0, sulfate: 0, chloride: 0, fluoride: 0, nitrate: 0 },
    carbonation: "Still", bottleSizes: [350, 500, 600, 1500], bottleMaterial: ["PET"],
    priceUsd500ml: 0.3, availableInThailand: true, website: "singha.com",
    notes: "Calcium removed for softer taste, no kettle stains"
  },
  {
    id: 10, brandName: "Crystal", productName: "Crystal Drinking Water",
    country: "Thailand", sourceType: "Purified", sourceLocation: "Thailand",
    pH: 7.0, tds: 30, minerals: { calcium: 0, magnesium: 0, sodium: 0, potassium: 0, bicarbonate: 0, silica: 0, sulfate: 0, chloride: 0, fluoride: 0, nitrate: 0 },
    carbonation: "Still", bottleSizes: [350, 600, 1500], bottleMaterial: ["PET"],
    priceUsd500ml: 0.2, availableInThailand: true, website: "crystal.co.th",
    notes: "NSF certified, first Thai water with US certification"
  },
  {
    id: 11, brandName: "Aura", productName: "Aura Mineral Water",
    country: "Thailand", sourceType: "Spring", sourceLocation: "Thailand mountainous region",
    pH: 7.5, tds: 100, minerals: { calcium: 0, magnesium: 0, sodium: 0, potassium: 0, bicarbonate: 0, silica: 0, sulfate: 0, chloride: 0, fluoride: 0, nitrate: 0 },
    carbonation: "Still", bottleSizes: [350, 500, 1500], bottleMaterial: ["PET"],
    priceUsd500ml: 0.35, availableInThailand: true, website: "",
    notes: "Sweet taste, high drinkability, local favorite"
  },
  {
    id: 12, brandName: "Mont Fleur", productName: "Mont Fleur Natural Mineral Water",
    country: "Thailand", sourceType: "Spring", sourceLocation: "Phop Phra District, Tak Province",
    pH: 7.5, tds: 150, minerals: { calcium: 0, magnesium: 0, sodium: 0, potassium: 0, bicarbonate: 0, silica: 0, sulfate: 0, chloride: 0, fluoride: 0, nitrate: 0 },
    carbonation: "Still", bottleSizes: [500, 1500], bottleMaterial: ["PET"],
    priceUsd500ml: 0.4, availableInThailand: true, website: "",
    notes: "8 minerals, iTQi Superior Taste Award winner"
  },
  {
    id: 13, brandName: "Nestle Pure Life", productName: "Nestle Pure Life Drinking Water",
    country: "Thailand", sourceType: "Purified", sourceLocation: "Multiple locations",
    pH: 7.5, tds: 516, minerals: { calcium: 0, magnesium: 0, sodium: 0, potassium: 0, bicarbonate: 0, silica: 0, sulfate: 0, chloride: 0, fluoride: 0, nitrate: 0 },
    carbonation: "Still", bottleSizes: [330, 500, 600, 1500], bottleMaterial: ["PET"],
    priceUsd500ml: 0.25, availableInThailand: true, website: "nestle-purelife.com",
    notes: "Global brand, local production"
  },
  {
    id: 14, brandName: "Minéré", productName: "Minéré Natural Mineral Water",
    country: "Thailand", sourceType: "Spring", sourceLocation: "Pho Sam Thon, Ayutthaya",
    pH: 7.5, tds: 120, minerals: { calcium: 0, magnesium: 0, sodium: 0, potassium: 0, bicarbonate: 0, silica: 0, sulfate: 0, chloride: 0, fluoride: 0, nitrate: 0 },
    carbonation: "Still", bottleSizes: [500, 1500], bottleMaterial: ["PET"],
    priceUsd500ml: 0.35, availableInThailand: true, website: "",
    notes: "By Nestle, mild taste"
  },
  {
    id: 15, brandName: "Purra", productName: "Purra Natural Mineral Water",
    country: "Thailand", sourceType: "Spring", sourceLocation: "Thailand",
    pH: 8.0, tds: 100, minerals: { calcium: 0, magnesium: 0, sodium: 0, potassium: 0, bicarbonate: 0, silica: 0, sulfate: 0, chloride: 0, fluoride: 0, nitrate: 0 },
    carbonation: "Still", bottleSizes: [500, 1500], bottleMaterial: ["PET"],
    priceUsd500ml: 0.35, availableInThailand: true, website: "",
    notes: "By Singha, Aquacert France certified, silica content"
  },
  {
    id: 16, brandName: "Chang", productName: "Chang Drinking Water",
    country: "Thailand", sourceType: "Purified", sourceLocation: "Ayutthaya Province",
    pH: 7.0, tds: 80, minerals: { calcium: 0, magnesium: 0, sodium: 0, potassium: 0, bicarbonate: 0, silica: 0, sulfate: 0, chloride: 0, fluoride: 0, nitrate: 0 },
    carbonation: "Still", bottleSizes: [350, 460, 600, 1500], bottleMaterial: ["PET"],
    priceUsd500ml: 0.3, availableInThailand: true, website: "",
    notes: "By ThaiBev (beer company), smooth texture"
  },
  {
    id: 17, brandName: "Namthip", productName: "Namthip Drinking Water",
    country: "Thailand", sourceType: "Purified", sourceLocation: "Thailand",
    pH: 7.0, tds: 40, minerals: { calcium: 0, magnesium: 0, sodium: 0, potassium: 0, bicarbonate: 0, silica: 0, sulfate: 0, chloride: 0, fluoride: 0, nitrate: 0 },
    carbonation: "Still", bottleSizes: [350, 550, 1500], bottleMaterial: ["PET"],
    priceUsd500ml: 0.2, availableInThailand: true, website: "",
    notes: "By Coca-Cola Thailand"
  },
  {
    id: 18, brandName: "Sprinkle", productName: "Sprinkle Premium Drinking Water",
    country: "Thailand", sourceType: "Purified", sourceLocation: "Thailand",
    pH: 7.0, tds: 30, minerals: { calcium: 0, magnesium: 0, sodium: 0, potassium: 0, bicarbonate: 0, silica: 0, sulfate: 0, chloride: 0, fluoride: 0, nitrate: 0 },
    carbonation: "Still", bottleSizes: [350, 500, 1500], bottleMaterial: ["PET"],
    priceUsd500ml: 0.3, availableInThailand: true, website: "",
    notes: "iF Design Award 2014 for bottle design"
  },
  {
    id: 19, brandName: "Volvic", productName: "Volvic Natural Mineral Water",
    country: "France", sourceType: "Volcanic", sourceLocation: "Clairvic Spring, Auvergne",
    pH: 7.0, tds: 130, minerals: { calcium: 12, magnesium: 8, sodium: 12, potassium: 6, bicarbonate: 74, silica: 32, sulfate: 9, chloride: 15, fluoride: 0.2, nitrate: 7 },
    carbonation: "Still", bottleSizes: [500, 1000, 1500], bottleMaterial: ["PET"],
    priceUsd500ml: 2.0, availableInThailand: true, website: "volvic.com",
    notes: "Volcanic filtration, balanced minerals"
  },
  {
    id: 20, brandName: "Essentia", productName: "Essentia Ionized Alkaline Water",
    country: "USA", sourceType: "Purified", sourceLocation: "Multiple US locations",
    pH: 9.5, tds: 70, minerals: { calcium: 0, magnesium: 0, sodium: 0, potassium: 0, bicarbonate: 0, silica: 0, sulfate: 0, chloride: 0, fluoride: 0, nitrate: 0 },
    carbonation: "Still", bottleSizes: [500, 700, 1000, 1500], bottleMaterial: ["PET"],
    priceUsd500ml: 2.5, availableInThailand: false, website: "essentiawater.com",
    notes: "Ionized alkaline, electrolytes added"
  },
  {
    id: 21, brandName: "Dasani", productName: "Dasani Purified Water",
    country: "USA", sourceType: "Purified", sourceLocation: "Multiple US locations",
    pH: 5.6, tds: 30, minerals: { calcium: 0, magnesium: 0, sodium: 0, potassium: 0, bicarbonate: 0, silica: 0, sulfate: 0, chloride: 0, fluoride: 0, nitrate: 0 },
    carbonation: "Still", bottleSizes: [350, 500, 591, 1000], bottleMaterial: ["PET"],
    priceUsd500ml: 1.5, availableInThailand: false, website: "dasani.com",
    notes: "By Coca-Cola, minerals added for taste"
  },
  {
    id: 22, brandName: "Aquafina", productName: "Aquafina Purified Drinking Water",
    country: "USA", sourceType: "Purified", sourceLocation: "Multiple US locations",
    pH: 6.0, tds: 4, minerals: { calcium: 0, magnesium: 0, sodium: 0, potassium: 0, bicarbonate: 0, silica: 0, sulfate: 0, chloride: 0, fluoride: 0, nitrate: 0 },
    carbonation: "Still", bottleSizes: [350, 500, 591, 1000], bottleMaterial: ["PET"],
    priceUsd500ml: 1.5, availableInThailand: false, website: "aquafina.com",
    notes: "By PepsiCo, reverse osmosis purified"
  },
  {
    id: 23, brandName: "Mountain Valley", productName: "Mountain Valley Spring Water",
    country: "USA", sourceType: "Spring", sourceLocation: "Ouachita Mountains, Arkansas",
    pH: 7.8, tds: 220, minerals: { calcium: 68, magnesium: 8, sodium: 3, potassium: 1, bicarbonate: 200, silica: 0, sulfate: 8, chloride: 2, fluoride: 0.2, nitrate: 0 },
    carbonation: "Still", bottleSizes: [500, 750, 1000], bottleMaterial: ["Glass"],
    priceUsd500ml: 3.5, availableInThailand: false, website: "mountainvalleyspring.com",
    notes: "140+ years of bottling, glass bottles only"
  },
  {
    id: 24, brandName: "Smartwater", productName: "Glaceau Smartwater",
    country: "USA", sourceType: "Purified", sourceLocation: "Multiple locations",
    pH: 7.0, tds: 10, minerals: { calcium: 0, magnesium: 0, sodium: 0, potassium: 0, bicarbonate: 0, silica: 0, sulfate: 0, chloride: 0, fluoride: 0, nitrate: 0 },
    carbonation: "Still", bottleSizes: [500, 700, 1000], bottleMaterial: ["PET"],
    priceUsd500ml: 2.0, availableInThailand: false, website: "drinksmartwater.com",
    notes: "Vapor distilled, electrolytes added"
  },
  {
    id: 25, brandName: "Liquid Death", productName: "Liquid Death Mountain Water",
    country: "Austria", sourceType: "Spring", sourceLocation: "Austrian Alps",
    pH: 7.0, tds: 180, minerals: { calcium: 0, magnesium: 0, sodium: 0, potassium: 0, bicarbonate: 0, silica: 0, sulfate: 0, chloride: 0, fluoride: 0, nitrate: 0 },
    carbonation: "Still", bottleSizes: [500], bottleMaterial: ["Can"],
    priceUsd500ml: 2.0, availableInThailand: false, website: "liquiddeath.com",
    notes: "Aluminum cans, edgy branding"
  },
  {
    id: 26, brandName: "Poland Spring", productName: "Poland Spring Natural Spring Water",
    country: "USA", sourceType: "Spring", sourceLocation: "Multiple springs, Maine",
    pH: 6.8, tds: 35, minerals: { calcium: 8, magnesium: 2, sodium: 5, potassium: 0, bicarbonate: 15, silica: 0, sulfate: 5, chloride: 7, fluoride: 0, nitrate: 0 },
    carbonation: "Still", bottleSizes: [500, 700, 1000, 1500], bottleMaterial: ["PET"],
    priceUsd500ml: 1.5, availableInThailand: false, website: "polandspring.com",
    notes: "Multiple Maine springs, Nestle brand"
  },
  {
    id: 27, brandName: "Waiakea", productName: "Waiakea Hawaiian Volcanic Water",
    country: "USA", sourceType: "Volcanic", sourceLocation: "Mauna Loa, Hawaii",
    pH: 8.2, tds: 80, minerals: { calcium: 0, magnesium: 0, sodium: 0, potassium: 0, bicarbonate: 0, silica: 58, sulfate: 0, chloride: 0, fluoride: 0, nitrate: 0 },
    carbonation: "Still", bottleSizes: [500, 700, 1000], bottleMaterial: ["PET"],
    priceUsd500ml: 2.8, availableInThailand: false, website: "waiakea.com",
    notes: "Carbon neutral, high silica"
  },
  {
    id: 28, brandName: "Eternal", productName: "Eternal Naturally Alkaline Spring Water",
    country: "USA", sourceType: "Spring", sourceLocation: "California and Tennessee",
    pH: 7.8, tds: 150, minerals: { calcium: 0, magnesium: 0, sodium: 0, potassium: 0, bicarbonate: 0, silica: 0, sulfate: 0, chloride: 0, fluoride: 0, nitrate: 0 },
    carbonation: "Still", bottleSizes: [500, 600, 1000, 1500], bottleMaterial: ["PET"],
    priceUsd500ml: 2.2, availableInThailand: false, website: "eternalwater.com",
    notes: "Natural alkalinity, BPA-free"
  },
  {
    id: 29, brandName: "Proud Source", productName: "Proud Source Spring Water",
    country: "USA", sourceType: "Spring", sourceLocation: "Rocky Mountains",
    pH: 8.1, tds: 90, minerals: { calcium: 0, magnesium: 0, sodium: 0, potassium: 0, bicarbonate: 0, silica: 0, sulfate: 0, chloride: 0, fluoride: 0, nitrate: 0 },
    carbonation: "Still", bottleSizes: [500, 750], bottleMaterial: ["Can"],
    priceUsd500ml: 2.5, availableInThailand: false, website: "proudsourcewater.com",
    notes: "Aluminum bottles, infinitely recyclable"
  },
  {
    id: 30, brandName: "Core Hydration", productName: "Core Hydration Perfect pH Water",
    country: "USA", sourceType: "Purified", sourceLocation: "USA",
    pH: 7.4, tds: 50, minerals: { calcium: 0, magnesium: 0, sodium: 0, potassium: 0, bicarbonate: 0, silica: 0, sulfate: 0, chloride: 0, fluoride: 0, nitrate: 0 },
    carbonation: "Still", bottleSizes: [500, 700, 1000], bottleMaterial: ["PET"],
    priceUsd500ml: 2.0, availableInThailand: false, website: "corehydration.com",
    notes: "Balanced pH 7.4, electrolytes added"
  },
];

export function getBrandById(id: number): WaterBrand | undefined {
  return brands.find((b) => b.id === id);
}

export function getBrandsByCountry(country: string): WaterBrand[] {
  return brands.filter((b) => b.country === country);
}

export function getBrandsBySource(source: string): WaterBrand[] {
  return brands.filter((b) => b.sourceType === source);
}

export function getAvailableInThailand(): WaterBrand[] {
  return brands.filter((b) => b.availableInThailand);
}
