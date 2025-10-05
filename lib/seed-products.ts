export type SeedProduct = {
  id: string
  name: string
  category: "mobiles" | "laptops" | "clothes" | "kitchen"
  price: number
  imageUrl: string
}

// Helper to make consistent placeholder images with descriptive queries
const ph = (w: number, h: number, q: string) => `/placeholder.svg?height=${h}&width=${w}&query=${encodeURIComponent(q)}`

export const SEED_PRODUCTS: SeedProduct[] = [
  // 12 Mobiles (mix Android + iPhone)
  {
    id: "m1",
    name: "iPhone 15",
    category: "mobiles",
    price: 69999,
    imageUrl: ph(640, 640, "Apple iPhone 15 smartphone product photo front"),
  },
  {
    id: "m2",
    name: "iPhone 15 Pro",
    category: "mobiles",
    price: 119999,
    imageUrl: ph(640, 640, "Apple iPhone 15 Pro smartphone product photo"),
  },
  {
    id: "m3",
    name: "Samsung Galaxy S24",
    category: "mobiles",
    price: 79999,
    imageUrl: ph(640, 640, "Samsung Galaxy S24 smartphone product image"),
  },
  {
    id: "m4",
    name: "Samsung Galaxy A55",
    category: "mobiles",
    price: 32999,
    imageUrl: ph(640, 640, "Samsung Galaxy A55 smartphone"),
  },
  {
    id: "m5",
    name: "OnePlus 12",
    category: "mobiles",
    price: 64999,
    imageUrl: ph(640, 640, "OnePlus 12 smartphone product render"),
  },
  { id: "m6", name: "OnePlus Nord 4", category: "mobiles", price: 28999, imageUrl: ph(640, 640, "OnePlus Nord phone") },
  {
    id: "m7",
    name: "Google Pixel 8",
    category: "mobiles",
    price: 69999,
    imageUrl: ph(640, 640, "Google Pixel 8 smartphone"),
  },
  {
    id: "m8",
    name: "Google Pixel 8a",
    category: "mobiles",
    price: 38999,
    imageUrl: ph(640, 640, "Google Pixel 8a smartphone"),
  },
  {
    id: "m9",
    name: "Xiaomi Redmi Note 13",
    category: "mobiles",
    price: 17999,
    imageUrl: ph(640, 640, "Xiaomi Redmi Note 13 smartphone"),
  },
  {
    id: "m10",
    name: "POCO X6 Pro",
    category: "mobiles",
    price: 26999,
    imageUrl: ph(640, 640, "POCO X6 Pro smartphone"),
  },
  {
    id: "m11",
    name: "Realme P1 5G",
    category: "mobiles",
    price: 14999,
    imageUrl: ph(640, 640, "Realme P1 5G smartphone"),
  },
  {
    id: "m12",
    name: "Moto G96 5G",
    category: "mobiles",
    price: 15999,
    imageUrl: ph(640, 640, "Motorola Moto G96 5G smartphone"),
  },

  // 6 Laptops
  {
    id: "l1",
    name: 'MacBook Air M3 13"',
    category: "laptops",
    price: 104999,
    imageUrl: ph(800, 600, "Apple MacBook Air M3 13-inch laptop"),
  },
  {
    id: "l2",
    name: 'MacBook Pro M3 14"',
    category: "laptops",
    price: 179999,
    imageUrl: ph(800, 600, "Apple MacBook Pro M3 14-inch laptop"),
  },
  {
    id: "l3",
    name: "ASUS ROG Strix G16",
    category: "laptops",
    price: 129999,
    imageUrl: ph(800, 600, "ASUS ROG Strix G16 gaming laptop"),
  },
  {
    id: "l4",
    name: "Dell XPS 13",
    category: "laptops",
    price: 119999,
    imageUrl: ph(800, 600, "Dell XPS 13 premium ultrabook"),
  },
  {
    id: "l5",
    name: "HP Pavilion 15",
    category: "laptops",
    price: 62999,
    imageUrl: ph(800, 600, "HP Pavilion 15 laptop"),
  },
  {
    id: "l6",
    name: "Lenovo IdeaPad Slim 5",
    category: "laptops",
    price: 57999,
    imageUrl: ph(800, 600, "Lenovo IdeaPad Slim 5 laptop"),
  },

  // 5 Clothes
  {
    id: "c1",
    name: "Levi’s 511 Jeans",
    category: "clothes",
    price: 3499,
    imageUrl: ph(640, 640, "Blue jeans Levi s 511 product photo"),
  },
  {
    id: "c2",
    name: "Adidas Running Tee",
    category: "clothes",
    price: 1499,
    imageUrl: ph(640, 640, "Adidas running t shirt product photo"),
  },
  {
    id: "c3",
    name: "Nike Air Hoodie",
    category: "clothes",
    price: 3499,
    imageUrl: ph(640, 640, "Nike hoodie product photo black"),
  },
  {
    id: "c4",
    name: "Zara Cotton Shirt",
    category: "clothes",
    price: 2299,
    imageUrl: ph(640, 640, "Zara cotton shirt product photo"),
  },
  {
    id: "c5",
    name: "H&M Relaxed Chinos",
    category: "clothes",
    price: 1999,
    imageUrl: ph(640, 640, "H and M chinos product photo"),
  },

  // 5 Kitchen + accessories
  {
    id: "k1",
    name: "Prestige Mixer Grinder",
    category: "kitchen",
    price: 3999,
    imageUrl: ph(800, 600, "Prestige mixer grinder kitchen appliance"),
  },
  {
    id: "k2",
    name: "Philips Air Fryer",
    category: "kitchen",
    price: 7999,
    imageUrl: ph(800, 600, "Philips air fryer product image"),
  },
  {
    id: "k3",
    name: "Borosil Dinner Set 18pc",
    category: "kitchen",
    price: 2499,
    imageUrl: ph(800, 640, "Borosil dinner set plates bowls product photo"),
  },
  {
    id: "k4",
    name: "Wonderchef Nonstick Pan",
    category: "kitchen",
    price: 1299,
    imageUrl: ph(800, 600, "Nonstick fry pan kitchen cookware"),
  },
  {
    id: "k5",
    name: "Pigeon Electric Kettle",
    category: "kitchen",
    price: 999,
    imageUrl: ph(800, 600, "Pigeon electric kettle kitchen appliance"),
  },
]

export const LOCAL_IMAGE_MAP: Record<string, string> = {
  // Mobiles (20)
  m1: "/products/mobiles/iphone-15.jpg",
  m2: "/products/mobiles/iphone-15-pro.jpg",
  m3: "/products/mobiles/samsung-galaxy-s24.jpg",
  m4: "/products/mobiles/samsung-galaxy-a55.jpg",
  m5: "/products/mobiles/oneplus-12.jpg",
  m6: "/products/mobiles/oneplus-nord-4.jpg",
  m7: "/products/mobiles/google-pixel-8.jpg",
  m8: "/products/mobiles/google-pixel-8a.jpg",
  m9: "/products/mobiles/redmi-note-13.jpg",
  m10: "/products/mobiles/poco-x6-pro.jpg",
  m11: "/products/mobiles/realme-p1-5g.jpg",
  m12: "/products/mobiles/moto-g96-5g.jpg",
  m13: "/products/mobiles/oppo-k13-5g.jpg",
  m14: "/products/mobiles/vivo-v30.jpg",
  m15: "/products/mobiles/iqoo-neo9.jpg",
  m16: "/products/mobiles/nothing-phone-2a.jpg",
  m17: "/products/mobiles/motorola-edge-50.jpg",
  m18: "/products/mobiles/xiaomi-14.jpg",
  m19: "/products/mobiles/realme-gt-6.jpg",
  m20: "/products/mobiles/samsung-s23-fe.jpg",

  // Laptops
  l1: "/products/laptops/macbook-air-m3.jpg",
  l2: "/products/laptops/macbook-pro-m3.jpg",
  l3: "/products/laptops/asus-rog-g16.jpg",
  l4: "/products/laptops/dell-xps-13.jpg",
  l5: "/products/laptops/hp-pavilion-15.jpg",
  l6: "/products/laptops/lenovo-ideapad-slim5.jpg",
  l7: "/products/laptops/acer-nitro-5.jpg",
  l8: "/products/laptops/lg-gram-16.jpg",

  // Clothes
  c1: "/products/clothes/levis-511-jeans.jpg",
  c2: "/products/clothes/adidas-running-tee.jpg",
  c3: "/products/clothes/nike-air-hoodie.jpg",
  c4: "/products/clothes/zara-cotton-shirt.jpg",
  c5: "/products/clothes/hm-chinos.jpg",
  c6: "/products/clothes/puma-shorts.jpg",
  c7: "/products/clothes/uniqlo-parka.jpg",
  c8: "/products/clothes/uspa-polo.jpg",

  // Kitchen
  k1: "/products/kitchen/prestige-mixer.jpg",
  k2: "/products/kitchen/philips-airfryer.jpg",
  k3: "/products/kitchen/borosil-dinner-set.jpg",
  k4: "/products/kitchen/wonderchef-pan.jpg",
  k5: "/products/kitchen/pigeon-kettle.jpg",
  k6: "/products/kitchen/bosch-mixer.jpg",
  k7: "/products/kitchen/tupperware-containers.jpg",
  k8: "/products/kitchen/hawkins-pressure-cooker.jpg",
}

const EXTRA_PRODUCTS: SeedProduct[] = [
  // 8 more mobiles to reach 20
  { id: "m13", name: "OPPO K13 5G", category: "mobiles", price: 14999, imageUrl: LOCAL_IMAGE_MAP["m13"] },
  { id: "m14", name: "vivo V30", category: "mobiles", price: 32999, imageUrl: LOCAL_IMAGE_MAP["m14"] },
  { id: "m15", name: "iQOO Neo 9", category: "mobiles", price: 29999, imageUrl: LOCAL_IMAGE_MAP["m15"] },
  { id: "m16", name: "Nothing Phone 2a", category: "mobiles", price: 23999, imageUrl: LOCAL_IMAGE_MAP["m16"] },
  { id: "m17", name: "Motorola Edge 50", category: "mobiles", price: 34999, imageUrl: LOCAL_IMAGE_MAP["m17"] },
  { id: "m18", name: "Xiaomi 14", category: "mobiles", price: 69999, imageUrl: LOCAL_IMAGE_MAP["m18"] },
  { id: "m19", name: "Realme GT 6", category: "mobiles", price: 30999, imageUrl: LOCAL_IMAGE_MAP["m19"] },
  { id: "m20", name: "Samsung S23 FE", category: "mobiles", price: 41999, imageUrl: LOCAL_IMAGE_MAP["m20"] },

  // 2 more laptops
  { id: "l7", name: "Acer Nitro 5", category: "laptops", price: 74999, imageUrl: LOCAL_IMAGE_MAP["l7"] },
  { id: "l8", name: "LG Gram 16", category: "laptops", price: 134999, imageUrl: LOCAL_IMAGE_MAP["l8"] },

  // 3 more clothes
  { id: "c6", name: "Puma Training Shorts", category: "clothes", price: 1299, imageUrl: LOCAL_IMAGE_MAP["c6"] },
  { id: "c7", name: "Uniqlo Parka", category: "clothes", price: 3999, imageUrl: LOCAL_IMAGE_MAP["c7"] },
  { id: "c8", name: "USPA Polo Tee", category: "clothes", price: 1799, imageUrl: LOCAL_IMAGE_MAP["c8"] },

  // 3 more kitchen
  { id: "k6", name: "Bosch Mixer", category: "kitchen", price: 4599, imageUrl: LOCAL_IMAGE_MAP["k6"] },
  { id: "k7", name: "Tupperware Containers", category: "kitchen", price: 1299, imageUrl: LOCAL_IMAGE_MAP["k7"] },
  { id: "k8", name: "Hawkins Pressure Cooker", category: "kitchen", price: 2599, imageUrl: LOCAL_IMAGE_MAP["k8"] },
]

export const ALL_PRODUCTS: SeedProduct[] = [...SEED_PRODUCTS, ...EXTRA_PRODUCTS].map((p) => ({
  ...p,
  imageUrl: LOCAL_IMAGE_MAP[p.id] ?? p.imageUrl,
}))
