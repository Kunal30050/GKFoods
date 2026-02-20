export const categories = [
  {
    id: 'upwas',
    name: 'Upwas Food',
    description: 'Traditional fasting foods'
  },
  {
    id: 'snacks',
    name: 'Chakli and Laddu',
    description: 'Traditional snacks and sweets'
  }
];

export const products = [
  // Upwas Food
  {
    id: 1,
    name: 'Sabu + Bhagar Thalipeeth',
    category: 'upwas',
    price: 180,
    originalPrice: 220,
    image: '/images/thalipeeth.png',
    description: 'Nutritious thalipeeth made with sabu (sago) and bhagar, perfect for fasting days. Rich in flavor and traditionally prepared.',
    rating: 4.8,
    isUpwas: true,
    tags: ['Fasting Food', 'Nutritious', 'Traditional']
  },
  {
    id: 2,
    name: 'Rajgeera Kheer',
    category: 'upwas',
    price: 150,
    image: '/images/Rajgeera.png',
    description: 'Crispy and light rajgeera (amaranth) khis, specially made for upwas. A healthy and delicious fasting snack.',
    rating: 4.7,
    isUpwas: true,
    tags: ['Gluten-free', 'Light', 'Crispy']
  },
 
  {
    id: 4,
    name: 'Sabudana Vada',
    category: 'upwas',
    price: 100,
    image: '/images/sabudana.png',
    description: 'Crispy sabudana vadas made with sago pearls, potatoes, and aromatic spices. A fasting favorite.',
    rating: 4.6,
    isUpwas: true,
    tags: ['Crispy', 'Spicy', 'Popular']
  },

  // Chakli and Laddu
  {
    id: 5,
    name: 'Traditional Chakli',
    category: 'snacks',
    price: 200,
    originalPrice: 250,
    image: '/images/Chakli.png',
    description: 'Authentic homemade chakli with perfect spiral shape and crispy texture. Made with rice flour and traditional spices.',
    rating: 4.9,
    tags: ['Crispy', 'Spicy', 'Homemade']
  },
  {
    id: 6,
    name: 'Besan Laddu',
    category: 'snacks',
    price: 160,
    image: '/images/Laddu.png',
    description: 'Rich and aromatic besan laddus made with roasted gram flour, ghee, and cardamom. A traditional sweet treat.',
    rating: 4.8,
    tags: ['Sweet', 'Rich', 'Festival Special']
  },
  
  {
    id: 9,
    name: 'Butter Chakli',
    category: 'snacks',
    price: 220,
    image: '/images/Chakli.png',
    description: 'Premium butter chakli with extra ghee and spices. Rich, crispy, and absolutely irresistible.',
    rating: 4.9,
    tags: ['Premium', 'Buttery', 'Rich']
  },
  
];

export const featuredProducts = products.filter(product => [1, 5, 6, 2].includes(product.id));