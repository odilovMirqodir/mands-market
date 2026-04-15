// Mock product data for Mands Market
const PRODUCTS = [
  {
    id: 1,
    name: "Mol go'shti 1 kg",
    category: "Go'sht",
    image: "🥩",
    offers: [
      { store: "Korzinka Go", price: 85000, oldPrice: 95000, district: "Yunusobod" },
      { store: "Yandex Lavka", price: 88000, oldPrice: null, district: "Yunusobod" },
      { store: "Havas", price: 82000, oldPrice: null, district: "Yunusobod" },
      { store: "Makro", price: 87000, oldPrice: 92000, district: "Chilonzor" }
    ]
  },
  {
    id: 2,
    name: "Tuxum 10 dona",
    category: "Tuxum",
    image: "🥚",
    offers: [
      { store: "Korzinka Go", price: 28000, oldPrice: null, district: "Mirobod" },
      { store: "Yandex Lavka", price: 29500, oldPrice: 32000, district: "Mirobod" },
      { store: "Havas", price: 27000, oldPrice: null, district: "Mirobod" },
      { store: "Makro", price: 28500, oldPrice: null, district: "Mirzo-Ulug'bek" }
    ]
  },
  {
    id: 3,
    name: "Coca-Cola 1L",
    category: "Ichimliklar",
    image: "🥤",
    offers: [
      { store: "Korzinka Go", price: 15000, oldPrice: null, district: "Yakkasaroy" },
      { store: "Yandex Lavka", price: 16500, oldPrice: 18000, district: "Yakkasaroy" },
      { store: "Havas", price: 14500, oldPrice: null, district: "Yakkasaroy" },
      { store: "Makro", price: 15500, oldPrice: null, district: "Sergeli" }
    ]
  },
  {
    id: 4,
    name: "Sut 1L",
    category: "Sut mahsulotlari",
    image: "🥛",
    offers: [
      { store: "Korzinka Go", price: 32000, oldPrice: 35000, district: "Olmazor" },
      { store: "Yandex Lavka", price: 33500, oldPrice: null, district: "Olmazor" },
      { store: "Havas", price: 31500, oldPrice: null, district: "Olmazor" },
      { store: "Makro", price: 32500, oldPrice: null, district: "Shayxontohur" }
    ]
  },
  {
    id: 5,
    name: "Lavash",
    category: "Non mahsulotlari",
    image: "🥙",
    offers: [
      { store: "Korzinka Go", price: 8500, oldPrice: null, district: "Uchtepa" },
      { store: "Yandex Lavka", price: 9000, oldPrice: 10000, district: "Uchtepa" },
      { store: "Havas", price: 8200, oldPrice: null, district: "Uchtepa" },
      { store: "Makro", price: 8800, oldPrice: null, district: "Yashnobod" }
    ]
  },
  {
    id: 6,
    name: "Banan 1 kg",
    category: "Meva-sabzavot",
    image: "🍌",
    offers: [
      { store: "Korzinka Go", price: 22000, oldPrice: 25000, district: "Yunusobod" },
      { store: "Yandex Lavka", price: 23500, oldPrice: null, district: "Yunusobod" },
      { store: "Havas", price: 21000, oldPrice: null, district: "Yunusobod" },
      { store: "Makro", price: 22500, oldPrice: null, district: "Chilonzor" }
    ]
  },
  {
    id: 7,
    name: "Olma 1 kg",
    category: "Meva-sabzavot",
    image: "🍎",
    offers: [
      { store: "Korzinka Go", price: 18000, oldPrice: null, district: "Mirobod" },
      { store: "Yandex Lavka", price: 19500, oldPrice: 21000, district: "Mirobod" },
      { store: "Havas", price: 17500, oldPrice: null, district: "Mirobod" },
      { store: "Makro", price: 18500, oldPrice: null, district: "Mirzo-Ulug'bek" }
    ]
  },
  {
    id: 8,
    name: "Qatiq 500ml",
    category: "Sut mahsulotlari",
    image: "🍶",
    offers: [
      { store: "Korzinka Go", price: 19000, oldPrice: 22000, district: "Yakkasaroy" },
      { store: "Yandex Lavka", price: 20500, oldPrice: null, district: "Yakkasaroy" },
      { store: "Havas", price: 18500, oldPrice: null, district: "Yakkasaroy" },
      { store: "Makro", price: 19500, oldPrice: null, district: "Sergeli" }
    ]
  },
  {
    id: 9,
    name: "Guruch 1 kg",
    category: "Maishiy tovarlar",
    image: "🌾",
    offers: [
      { store: "Korzinka Go", price: 35000, oldPrice: 38000, district: "Olmazor" },
      { store: "Yandex Lavka", price: 36500, oldPrice: null, district: "Olmazor" },
      { store: "Havas", price: 34000, oldPrice: null, district: "Olmazor" },
      { store: "Makro", price: 35500, oldPrice: null, district: "Shayxontohur" }
    ]
  },
  {
    id: 10,
    name: "Kir yuvish kukuni",
    category: "Maishiy tovarlar",
    image: "🧼",
    offers: [
      { store: "Korzinka Go", price: 45000, oldPrice: 52000, district: "Uchtepa" },
      { store: "Yandex Lavka", price: 48000, oldPrice: null, district: "Uchtepa" },
      { store: "Havas", price: 42000, oldPrice: null, district: "Uchtepa" },
      { store: "Makro", price: 46000, oldPrice: null, district: "Yashnobod" }
    ]
  },
  {
    id: 11,
    name: "Pepsi 1.5L",
    category: "Ichimliklar",
    image: "🥤",
    offers: [
      { store: "Korzinka Go", price: 19000, oldPrice: 22000, district: "Yunusobod" },
      { store: "Yandex Lavka", price: 20500, oldPrice: null, district: "Yunusobod" },
      { store: "Havas", price: 18000, oldPrice: null, district: "Yunusobod" },
      { store: "Makro", price: 19500, oldPrice: null, district: "Chilonzor" }
    ]
  },
  {
    id: 12,
    name: "Shakar 1 kg",
    category: "Maishiy tovarlar",
    image: "🍯",
    offers: [
      { store: "Korzinka Go", price: 22000, oldPrice: 25000, district: "Mirobod" },
      { store: "Yandex Lavka", price: 23500, oldPrice: null, district: "Mirobod" },
      { store: "Havas", price: 21000, oldPrice: null, district: "Mirobod" },
      { store: "Makro", price: 22500, oldPrice: null, district: "Mirzo-Ulug'bek" }
    ]
  },
  {
    id: 13,
    name: "Kartoshka 1 kg",
    category: "Meva-sabzavot",
    image: "🥔",
    offers: [
      { store: "Korzinka Go", price: 12000, oldPrice: 14000, district: "Yakkasaroy" },
      { store: "Yandex Lavka", price: 13500, oldPrice: null, district: "Yakkasaroy" },
      { store: "Havas", price: 11500, oldPrice: null, district: "Yakkasaroy" },
      { store: "Makro", price: 12500, oldPrice: null, district: "Sergeli" }
    ]
  },
  {
    id: 14,
    name: "Qo'y go'shti 1 kg",
    category: "Go'sht",
    image: "🥩",
    offers: [
      { store: "Korzinka Go", price: 95000, oldPrice: 105000, district: "Olmazor" },
      { store: "Yandex Lavka", price: 98000, oldPrice: null, district: "Olmazor" },
      { store: "Havas", price: 92000, oldPrice: null, district: "Olmazor" },
      { store: "Makro", price: 96500, oldPrice: null, district: "Shayxontohur" }
    ]
  },
  {
    id: 15,
    name: "Tovuq filesi 1 kg",
    category: "Go'sht",
    image: "🍗",
    offers: [
      { store: "Korzinka Go", price: 65000, oldPrice: 72000, district: "Uchtepa" },
      { store: "Yandex Lavka", price: 68000, oldPrice: null, district: "Uchtepa" },
      { store: "Havas", price: 62000, oldPrice: null, district: "Uchtepa" },
      { store: "Makro", price: 66000, oldPrice: null, district: "Yashnobod" }
    ]
  },
  {
    id: 16,
    name: "Non",
    category: "Non mahsulotlari",
    image: "🍞",
    offers: [
      { store: "Korzinka Go", price: 5500, oldPrice: null, district: "Yunusobod" },
      { store: "Yandex Lavka", price: 6000, oldPrice: 6500, district: "Yunusobod" },
      { store: "Havas", price: 5200, oldPrice: null, district: "Yunusobod" },
      { store: "Makro", price: 5700, oldPrice: null, district: "Chilonzor" }
    ]
  },
  {
    id: 17,
    name: "Yogurt 500ml",
    category: "Sut mahsulotlari",
    image: "🍶",
    offers: [
      { store: "Korzinka Go", price: 16000, oldPrice: 19000, district: "Mirobod" },
      { store: "Yandex Lavka", price: 17500, oldPrice: null, district: "Mirobod" },
      { store: "Havas", price: 15500, oldPrice: null, district: "Mirobod" },
      { store: "Makro", price: 16500, oldPrice: null, district: "Mirzo-Ulug'bek" }
    ]
  },
  {
    id: 18,
    name: "Sariyog' 200g",
    category: "Sut mahsulotlari",
    image: "🧈",
    offers: [
      { store: "Korzinka Go", price: 35000, oldPrice: 42000, district: "Yakkasaroy" },
      { store: "Yandex Lavka", price: 37500, oldPrice: null, district: "Yakkasaroy" },
      { store: "Havas", price: 33500, oldPrice: null, district: "Yakkasaroy" },
      { store: "Makro", price: 36000, oldPrice: null, district: "Sergeli" }
    ]
  },
  {
    id: 19,
    name: "Makaron 400g",
    category: "Maishiy tovarlar",
    image: "🍝",
    offers: [
      { store: "Korzinka Go", price: 18000, oldPrice: 21000, district: "Olmazor" },
      { store: "Yandex Lavka", price: 19500, oldPrice: null, district: "Olmazor" },
      { store: "Havas", price: 17000, oldPrice: null, district: "Olmazor" },
      { store: "Makro", price: 18500, oldPrice: null, district: "Shayxontohur" }
    ]
  },
  {
    id: 20,
    name: "Pechenye 300g",
    category: "Bolalar uchun",
    image: "🍪",
    offers: [
      { store: "Korzinka Go", price: 22000, oldPrice: 26000, district: "Uchtepa" },
      { store: "Yandex Lavka", price: 24000, oldPrice: null, district: "Uchtepa" },
      { store: "Havas", price: 20500, oldPrice: null, district: "Uchtepa" },
      { store: "Makro", price: 23000, oldPrice: null, district: "Yashnobod" }
    ]
  },
  {
    id: 21,
    name: "Tozalash vositasi",
    category: "Maishiy tovarlar",
    image: "🧹",
    offers: [
      { store: "Korzinka Go", price: 28000, oldPrice: 32000, district: "Yunusobod" },
      { store: "Yandex Lavka", price: 30000, oldPrice: null, district: "Yunusobod" },
      { store: "Havas", price: 26500, oldPrice: null, district: "Yunusobod" },
      { store: "Makro", price: 29000, oldPrice: null, district: "Chilonzor" }
    ]
  },
  {
    id: 22,
    name: "Bolalar pampersi M",
    category: "Bolalar uchun",
    image: "👶",
    offers: [
      { store: "Korzinka Go", price: 125000, oldPrice: 145000, district: "Mirobod" },
      { store: "Yandex Lavka", price: 132000, oldPrice: null, district: "Mirobod" },
      { store: "Havas", price: 120000, oldPrice: null, district: "Mirobod" },
      { store: "Makro", price: 128000, oldPrice: null, district: "Mirzo-Ulug'bek" }
    ]
  },
  {
    id: 23,
    name: "Qog'oz sochiq",
    category: "Maishiy tovarlar",
    image: "🧻",
    offers: [
      { store: "Korzinka Go", price: 48000, oldPrice: 56000, district: "Yakkasaroy" },
      { store: "Yandex Lavka", price: 52000, oldPrice: null, district: "Yakkasaroy" },
      { store: "Havas", price: 45000, oldPrice: null, district: "Yakkasaroy" },
      { store: "Makro", price: 50000, oldPrice: null, district: "Sergeli" }
    ]
  },
  {
    id: 24,
    name: "Tayyor salat 300g",
    category: "Tayyor ovqat",
    image: "🥗",
    offers: [
      { store: "Korzinka Go", price: 38000, oldPrice: 44000, district: "Olmazor" },
      { store: "Yandex Lavka", price: 41000, oldPrice: null, district: "Olmazor" },
      { store: "Havas", price: 36000, oldPrice: null, district: "Olmazor" },
      { store: "Makro", price: 39500, oldPrice: null, district: "Shayxontohur" }
    ]
  },
  {
    id: 25,
    name: "Idish yuvish vositasi",
    category: "Maishiy tovarlar",
    image: "🧴",
    offers: [
      { store: "Korzinka Go", price: 32000, oldPrice: 38000, district: "Uchtepa" },
      { store: "Yandex Lavka", price: 35000, oldPrice: null, district: "Uchtepa" },
      { store: "Havas", price: 30000, oldPrice: null, district: "Uchtepa" },
      { store: "Makro", price: 33500, oldPrice: null, district: "Yashnobod" }
    ]
  }
];

const CATEGORIES = [
  "Go'sht",
  "Ichimliklar",
  "Sut mahsulotlari",
  "Non mahsulotlari",
  "Meva-sabzavot",
  "Maishiy tovarlar",
  "Bolalar uchun",
  "Tayyor ovqat"
];

const DISTRICTS = [
  "Yunusobod",
  "Chilonzor",
  "Mirobod",
  "Mirzo-Ulug'bek",
  "Yakkasaroy",
  "Sergeli",
  "Olmazor",
  "Shayxontohur",
  "Uchtepa",
  "Yashnobod"
];

const TRENDING = [
  "mol go'shti",
  "tuxum",
  "cola 1l",
  "lavash",
  "sut 1l",
  "kir yuvish kukuni",
  "banan",
  "shakar"
];

const STORES = [
  { name: "Korzinka Go", id: "korzinka" },
  { name: "Yandex Lavka", id: "yandex" },
  { name: "Havas", id: "havas" },
  { name: "Makro", id: "makro" }
];

// Get current selected district from localStorage
function getCurrentDistrict() {
  return localStorage.getItem('selectedDistrict') || 'Yunusobod';
}

// Set selected district
function setCurrentDistrict(district) {
  localStorage.getItem('selectedDistrict');
  localStorage.setItem('selectedDistrict', district);
}

// Get user auth state
function getAuthUser() {
  const user = localStorage.getItem('authUser');
  return user ? JSON.parse(user) : null;
}

// Set user auth state
function setAuthUser(user) {
  localStorage.setItem('authUser', JSON.stringify(user));
}

// Logout user
function logoutUser() {
  localStorage.removeItem('authUser');
}

// Search products
function searchProducts(query) {
  const lowerQuery = query.toLowerCase();
  return PRODUCTS.filter(product =>
    product.name.toLowerCase().includes(lowerQuery) ||
    product.category.toLowerCase().includes(lowerQuery)
  );
}

// Get product by ID
function getProductById(id) {
  return PRODUCTS.find(p => p.id === parseInt(id));
}

// Format price with thousand separator
function formatPrice(price) {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}
