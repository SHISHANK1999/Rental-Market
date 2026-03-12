export const productsData = [
  // Fabrication products
  {
    id: 1,
    name: "Custom Exhibition Stall",
    price: 2500,
    category: "Fabrication",
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&h=300&fit=crop",
    description: "Professional exhibition stall with branding"
  },
  {
    id: 2,
    name: "Stage Backdrop",
    price: 1800,
    category: "Fabrication",
    image: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=400&h=300&fit=crop",
    description: "Custom designed stage backdrop"
  },
  {
    id: 3,
    name: "Brand Gate",
    price: 3500,
    category: "Fabrication",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop",
    description: "Welcome arch with company branding"
  },
  // Furniture products
  {
    id: 4,
    name: "Premium Sofa Set",
    price: 800,
    category: "Furniture",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop",
    description: "3-seater luxury sofa"
  },
  {
    id: 5,
    name: "Coffee Table",
    price: 300,
    category: "Furniture",
    image: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=400&h=300&fit=crop",
    description: "Modern glass coffee table"
  },
  {
    id: 6,
    name: "Director Chair",
    price: 150,
    category: "Furniture",
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=400&h=300&fit=crop",
    description: "Folding director chair with custom print"
  },
  // Decor products
  {
    id: 7,
    name: "Floral Centerpiece",
    price: 200,
    category: "Decor",
    image: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=400&h=300&fit=crop",
    description: "Beautiful flower arrangement"
  },
  {
    id: 8,
    name: "Balloon Decoration Set",
    price: 350,
    category: "Decor",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&h=300&fit=crop",
    description: "Colorful balloon bouquet"
  },
  {
    id: 9,
    name: "LED Wall Panel",
    price: 1200,
    category: "Decor",
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=300&fit=crop",
    description: "Interactive LED display panel"
  },
  // Lighting products
  {
    id: 10,
    name: "Spotlight Setup",
    price: 500,
    category: "Lighting",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=300&fit=crop",
    description: "Professional spotlight with stand"
  },
  {
    id: 11,
    name: "Chandelier Rental",
    price: 1500,
    category: "Lighting",
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=400&h=300&fit=crop",
    description: "Elegant crystal chandelier"
  },
  {
    id: 12,
    name: "String Lights",
    price: 200,
    category: "Lighting",
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=400&h=300&fit=crop",
    description: "50ft decorative string lights"
  },
  // Security products
  {
    id: 13,
    name: "Security Guard (24hrs)",
    price: 1200,
    category: "Security",
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=400&h=300&fit=crop",
    description: "Professional security personnel"
  },
  {
    id: 14,
    name: "CCTV Camera Setup",
    price: 800,
    category: "Security",
    image: "https://images.unsplash.com/photo-1557862921-37829c790f19?w=400&h=300&fit=crop",
    description: "4-camera surveillance system"
  },
  // Catering products
  {
    id: 15,
    name: "Chafing Dish Set",
    price: 400,
    category: "Catering",
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?w=400&h=300&fit=crop",
    description: "Professional food warmer set"
  },
  {
    id: 16,
    name: "Water Dispenser",
    price: 150,
    category: "Catering",
    image: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=400&h=300&fit=crop",
    description: "Hot and cold water dispenser"
  },
  {
    id: 17,
    name: "Portable Stove",
    price: 300,
    category: "Catering",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
    description: "Commercial gas stove"
  }
];

export const subcategories = [
  "Fabrication",
  "Furniture",
  "Decor",
  "Lighting",
  "Security",
  "Catering"
];

export const getProductsByCategory = (categoryName) => {
  return productsData.filter(
    (product) => product.category.toLowerCase() === categoryName.toLowerCase()
  );
};

