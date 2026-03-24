export type MenuItem = {
  id: string;
  category: string;
  name: string;
  description?: string;
  spiceLevel: number;
  price: number;
  badges?: string[];
  popular?: boolean;
};

export const MENU_CATEGORIES = [
  "Entrantes",
  "Curries",
  "Arroz & Pan",
  "Vegetariano",
  "Bebidas",
  "Postres"
];

export const MENU_ITEMS: MenuItem[] = [
  // ENTRANTES
  { id: "e1", category: "Entrantes", name: "Samosa (2 pcs)", description: "Masa crujiente rellena de papa y guisantes especiados", spiceLevel: 1, price: 3500 },
  { id: "e2", category: "Entrantes", name: "Pakora de Verduras", description: "Buñuelos de verduras en rebozado de especias", spiceLevel: 2, price: 4200 },
  { id: "e3", category: "Entrantes", name: "Sopa de Lentejas", description: "Dal de lentejas con cúrcuma y jengibre", spiceLevel: 1, price: 3800 },
  
  // CURRIES
  { id: "c1", category: "Curries", name: "Butter Chicken", description: "Pollo en salsa de tomate cremosa con especias suaves", spiceLevel: 1, price: 8900, popular: true },
  { id: "c2", category: "Curries", name: "Chicken Tikka Masala", description: "Pollo marinado en yogur con masala aromático", spiceLevel: 2, price: 9200, popular: true },
  { id: "c3", category: "Curries", name: "Chicken Karhai", description: "Estilo wok, tomates y chili fresco", spiceLevel: 3, price: 9500 },
  { id: "c4", category: "Curries", name: "Dal Makhani", description: "Lentejas negras cremosas cocinadas lentamente", spiceLevel: 1, price: 7500, popular: true },
  { id: "c5", category: "Curries", name: "Palak Paneer", description: "Queso fresco en salsa de espinacas", spiceLevel: 1, price: 8200, badges: ["V"], popular: true },
  { id: "c6", category: "Curries", name: "Lamb Rogan Josh", description: "Cordero en salsa especiada de Cachemira", spiceLevel: 3, price: 10900, popular: true },

  // ARROZ & PAN
  { id: "a1", category: "Arroz & Pan", name: "Vegetable Biryani", description: "Arroz basmati con verduras y azafrán", spiceLevel: 1, price: 8500, badges: ["V"], popular: true },
  { id: "a2", category: "Arroz & Pan", name: "Naan", description: "Pan plano clásico horneado al tandoor", spiceLevel: 0, price: 1800 },
  { id: "a3", category: "Arroz & Pan", name: "Garlic Naan", description: "Naan con mantequilla de ajo y cilantro", spiceLevel: 0, price: 2400 },
  { id: "a4", category: "Arroz & Pan", name: "Chapati", description: "Pan integral fino", spiceLevel: 0, price: 1500, popular: true },
  { id: "a5", category: "Arroz & Pan", name: "Rice Basmati", description: "Arroz basmati de grano largo", spiceLevel: 0, price: 2200 },

  // VEGETARIANO
  { id: "v1", category: "Vegetariano", name: "Chana Masala", description: "Garbanzos en salsa de tomate especiada", spiceLevel: 2, price: 7900, badges: ["V"] },
  { id: "v2", category: "Vegetariano", name: "Aloo Gobi", description: "Papas y coliflor al curry", spiceLevel: 1, price: 7500, badges: ["V"] },
  { id: "v3", category: "Vegetariano", name: "Raita", description: "Yogur con pepino y menta", spiceLevel: 0, price: 2000, badges: ["V"], popular: true },

  // BEBIDAS
  { id: "b1", category: "Bebidas", name: "Mango Lassi", description: "Yogur batido con mango", spiceLevel: 0, price: 3500 },
  { id: "b2", category: "Bebidas", name: "Chai Masala", description: "Té especiado con leche", spiceLevel: 0, price: 2800 },
  { id: "b3", category: "Bebidas", name: "Rose Lassi", description: "Yogur con agua de rosas", spiceLevel: 0, price: 3200 },

  // POSTRES
  { id: "p1", category: "Postres", name: "Gulab Jamun", description: "Bolitas de leche en almíbar de rosas", spiceLevel: 0, price: 3500 },
  { id: "p2", category: "Postres", name: "Kheer", description: "Arroz con leche especiado", spiceLevel: 0, price: 3200, popular: true },
  { id: "p3", category: "Postres", name: "Mango Kulfi", description: "Helado artesanal de mango", spiceLevel: 0, price: 3800 },
];
