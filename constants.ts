
import { Deal, MenuItem, VideoContent } from './types';

export const PHONE_NUMBERS = [
  "0307-9490721",
  "052-4641383",
  "0300-1453210",
  "0307-8737534",
  "0326-9772684"
];

export const ADDRESS = "Malak Shoping Center Main Bazar Chak Santhal Bajwat";
export const OPENING_HOURS = "10:00 AM - 01:00 AM";

export const MENU_SCANS = [
  { 
    id: 'scan1', 
    title: 'Pizza, Starters & Flavours', 
    url: 'https://placehold.co/800x1200/171717/f97316?text=Upload+Menu+Page+1\n(Pizza+&+Starters)&font=roboto',
    alt: 'Original Menu Page 1 - Pizzas and Starters'
  },
  { 
    id: 'scan2', 
    title: 'Burgers, Shawarma & Deals', 
    url: 'https://placehold.co/800x1200/171717/f97316?text=Upload+Menu+Page+2\n(Burgers+&+Deals)&font=roboto',
    alt: 'Original Menu Page 2 - Burgers and Deals'
  }
];

export const MENU_ITEMS: MenuItem[] = [
  // --- Starters ---
  {
    id: 's1',
    name: 'Large Fries',
    category: 'starter',
    price: 300,
    // Crispy golden fries
    image: 'https://images.unsplash.com/photo-1573080496987-a199f8cd75c5?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 's2',
    name: 'Pizza Fries',
    category: 'starter',
    price: 450,
    // Loaded fries
    image: 'https://images.unsplash.com/photo-1585109649139-3668018951a7?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 's3',
    name: 'Nuggets (6 Pcs)',
    category: 'starter',
    price: 300,
    variants: [
        { label: '6 Pcs', price: 300 },
        { label: '12 Pcs', price: 550 }
    ],
    // Golden fried nuggets
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 's4',
    name: 'Hot Shorts',
    category: 'starter',
    price: 490,
    description: '15 Pcs spicy bites.',
    // Spicy bites/popcorn chicken
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 's5',
    name: 'Cheese Sticks',
    category: 'starter',
    price: 550,
    // Mozzarella sticks
    image: 'https://images.unsplash.com/photo-1531749668029-2db88e4276c7?auto=format&fit=crop&q=80&w=800'
  },
  
  // --- Burgers ---
  {
    id: 'b1',
    name: 'Zinger Burger',
    category: 'burger',
    price: 300,
    description: 'Crispy fried chicken fillet with signature sauce.',
    // Classic Zinger
    image: 'https://images.unsplash.com/photo-1596662951482-0c4ba74a6df6?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    id: 'b2',
    name: 'Chicken Burger',
    category: 'burger',
    price: 290,
    // Standard juicy chicken burger
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'b3',
    name: 'Chicken Chapli Burger',
    category: 'burger',
    price: 290,
    description: 'Traditional spiced patty.',
    // Chapli/Patty burger
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'b4',
    name: 'Tower Sizzler Burger',
    category: 'burger',
    price: 450,
    description: 'Double patty loaded with cheese and veggies.',
    // Tall tower burger
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&q=80&w=800',
    isPopular: true
  },

  // --- Shawarma & Rolls ---
  {
    id: 'sh1',
    name: 'Chicken Shawarma',
    category: 'shawarma',
    price: 200,
    // Shawarma Wrap
    image: 'https://images.unsplash.com/photo-1633321769407-af3f2fdb4d54?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'sh2',
    name: 'Zinger Shawarma',
    category: 'shawarma',
    price: 250,
    // Fried chicken wrap
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&q=80&w=800',
    isPopular: true
  },
  {
    id: 'sh3',
    name: 'AFC Olive Shawarma',
    category: 'shawarma',
    price: 250,
    description: 'Loaded with olives and special sauce.',
    // Mediterranean style wrap
    image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'sh4',
    name: 'Zinger Paratha Roll',
    category: 'shawarma',
    price: 350,
    // Paratha roll style
    image: 'https://images.unsplash.com/photo-1562684814-5d0b4353f864?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'sh5',
    name: 'Chicken Paratha Roll',
    category: 'shawarma',
    price: 300,
    // Paratha roll
    image: 'https://images.unsplash.com/photo-1644365313936-228c2eb575d3?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'sh6',
    name: 'Malai Boti Paratha Roll',
    category: 'shawarma',
    price: 300,
    // Creamy roll
    image: 'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'sh7',
    name: 'Spring Roll',
    category: 'shawarma',
    price: 350,
    // Spring roll
    image: 'https://images.unsplash.com/photo-1544601284-2630b37cb51c?auto=format&fit=crop&q=80&w=800'
  },

  // --- Pizzas (Signature) ---
  {
    id: 'p1',
    name: 'AFC Special Pizza',
    category: 'pizza',
    description: 'Our signature blend of chicken, sausages, and secret sauce.',
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&q=80&w=800',
    variants: [
      { label: 'Small 8"', price: 650 },
      { label: 'Medium 10"', price: 1190 },
      { label: 'Large 13"', price: 1700 },
      { label: 'X-Large 15"', price: 2200 }
    ],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    isPopular: true
  },
  {
    id: 'p2',
    name: 'Malai Boti Pizza',
    category: 'pizza',
    description: 'Creamy Malai Boti chunks with cheese.',
    image: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&q=80&w=800',
    variants: [
      { label: 'Small 8"', price: 650 },
      { label: 'Medium 10"', price: 1190 },
      { label: 'Large 13"', price: 1700 },
      { label: 'X-Large 15"', price: 2200 }
    ]
  },
  {
    id: 'p3',
    name: 'Crown Crust',
    category: 'pizza',
    description: 'Stuffed crust perfection.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
    variants: [
      { label: 'Small 8"', price: 650 },
      { label: 'Medium 10"', price: 1400 },
      { label: 'Large 13"', price: 1900 },
      { label: 'X-Large 15"', price: 2500 }
    ]
  },
  {
    id: 'p4',
    name: 'AFC Cheese Stuff',
    category: 'pizza',
    description: 'Loaded with extra cheese in every bite.',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=800',
    variants: [
      { label: 'Small 8"', price: 650 },
      { label: 'Medium 10"', price: 1650 },
      { label: 'Large 13"', price: 2150 },
      { label: 'X-Large 15"', price: 2700 }
    ]
  },
  {
    id: 'p_arabic',
    name: 'Arabic Spice',
    category: 'pizza',
    description: 'Middle eastern flavors with a spicy kick.',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800',
    variants: [
      { label: 'Small 8"', price: 650 },
      { label: 'Medium 10"', price: 1190 },
      { label: 'Large 13"', price: 1700 },
      { label: 'X-Large 15"', price: 2200 }
    ]
  },
  {
    id: 'p_malai_donner',
    name: 'Malai Donner',
    category: 'pizza',
    description: 'Fusion of creamy malai and donner meat.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
    variants: [
      { label: 'Small 8"', price: 700 },
      { label: 'Medium 10"', price: 1250 },
      { label: 'Large 13"', price: 1750 },
      { label: 'X-Large 15"', price: 2300 }
    ]
  },
  {
    id: 'p_afc_donner',
    name: 'AFC Donner',
    category: 'pizza',
    description: 'Special donner meat loaded pizza.',
    image: 'https://images.unsplash.com/photo-1555072956-7758afb20e8f?auto=format&fit=crop&q=80&w=800',
    variants: [
      { label: 'Small 8"', price: 700 },
      { label: 'Medium 10"', price: 1250 },
      { label: 'Large 13"', price: 1750 },
      { label: 'X-Large 15"', price: 2300 }
    ]
  },


  // --- Pizzas (Regular & Others) ---
  {
    id: 'p5',
    name: 'Chicken Tikka',
    category: 'pizza',
    description: 'Traditional Tikka flavor.',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800',
    variants: [
      { label: 'Small 8"', price: 600 },
      { label: 'Medium 10"', price: 1050 },
      { label: 'Large 13"', price: 1499 },
      { label: 'X-Large 15"', price: 2000 }
    ]
  },
  {
    id: 'p6',
    name: 'Chicken Fajita',
    category: 'pizza',
    image: 'https://images.unsplash.com/photo-1593560708920-63984a8d6b00?auto=format&fit=crop&q=80&w=800',
    variants: [
      { label: 'Small 8"', price: 600 },
      { label: 'Medium 10"', price: 1050 },
      { label: 'Large 13"', price: 1499 },
      { label: 'X-Large 15"', price: 2000 }
    ]
  },
  {
    id: 'p7',
    name: 'Supereme',
    category: 'pizza',
    description: 'A supreme mix of vegetables and chicken.',
    image: 'https://images.unsplash.com/photo-1595854341625-f718345156a2?auto=format&fit=crop&q=80&w=800',
    variants: [
      { label: 'Small 8"', price: 600 },
      { label: 'Medium 10"', price: 1050 },
      { label: 'Large 13"', price: 1499 },
      { label: 'X-Large 15"', price: 2000 }
    ]
  },
  {
    id: 'p8',
    name: 'Hot n Spice',
    category: 'pizza',
    description: 'For those who love it hot.',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=800',
    variants: [
      { label: 'Small 8"', price: 600 },
      { label: 'Medium 10"', price: 1050 },
      { label: 'Large 13"', price: 1499 },
      { label: 'X-Large 15"', price: 2000 }
    ]
  },
  {
    id: 'p9',
    name: 'Chicken Cheese Lover',
    category: 'pizza',
    description: 'Cheesy chicken goodness.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
    variants: [
      { label: 'Small 8"', price: 600 },
      { label: 'Medium 10"', price: 1050 },
      { label: 'Large 13"', price: 1499 },
      { label: 'X-Large 15"', price: 2000 }
    ]
  },
  {
    id: 'p10',
    name: 'Vegi Lover',
    category: 'pizza',
    description: 'Fresh vegetables galore.',
    image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?auto=format&fit=crop&q=80&w=800',
    variants: [
      { label: 'Small 8"', price: 600 },
      { label: 'Medium 10"', price: 1050 },
      { label: 'Large 13"', price: 1499 },
      { label: 'X-Large 15"', price: 2000 }
    ]
  },
  {
    id: 'p11',
    name: 'Mexican',
    category: 'pizza',
    description: 'Authentic Mexican flavors.',
    image: 'https://images.unsplash.com/photo-1620374707354-52a1068832c3?auto=format&fit=crop&q=80&w=800',
    variants: [
      { label: 'Small 8"', price: 600 },
      { label: 'Medium 10"', price: 1050 },
      { label: 'Large 13"', price: 1499 },
      { label: 'X-Large 15"', price: 2000 }
    ]
  },

  // --- Wings ---
  {
    id: 'w1',
    name: 'Oven Baked Wings',
    category: 'wings',
    // Glazed wings
    image: 'https://images.unsplash.com/photo-1527477396000-64bc618ad181?auto=format&fit=crop&q=80&w=800',
    variants: [
      { label: '6 Pcs', price: 380 },
      { label: '12 Pcs', price: 700 }
    ]
  },
  {
    id: 'w2',
    name: 'Crispy Wings',
    category: 'wings',
    // Fried wings
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&q=80&w=800',
    variants: [
      { label: '6 Pcs', price: 380 },
      { label: '12 Pcs', price: 700 }
    ]
  }
];

export const DEALS: Deal[] = [
  // High quality combo images
  { id: 'd1', name: 'Deal 1', description: '2 Chicken Shawarma + 1 NR Bottle', price: 449, image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&q=80&w=800' },
  { id: 'd2', name: 'Deal 2', description: '5 Chicken Shawarma + 1 Liter Bottle', price: 1049, image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&q=80&w=800' },
  { id: 'd3', name: 'Deal 3', description: '2 Zinger Shawarma + 1 Zinger Burger + 1 Tower Burger + 1 Liter Bottle', price: 1249, image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=800' },
  { id: 'd4', name: 'Deal 4', description: '3 Zinger Shawarma + 1 Liter Bottle', price: 850, image: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&q=80&w=800' },
  { id: 'd5', name: 'Deal 5', description: '1 Small Pizza + 1 Zinger Burger + 1 Chicken Shawarma + 1 Liter Bottle', price: 1199, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800' },
  { id: 'd6', name: 'Deal 6', description: '2 Small Pizza + 1 Liter Bottle', price: 1299, image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&q=80&w=800' },
  { id: 'd7', name: 'Deal 7', description: '2 Medium Pizza + 1.5 Liter Bottle', price: 2399, image: 'https://images.unsplash.com/photo-1593560708920-63984a8d6b00?auto=format&fit=crop&q=80&w=800' },
  { id: 'd8', name: 'Deal 8', description: '1 Small Pizza + 1 Medium Pizza + 1 Large Pizza + 1.5 Liter Bottle', price: 3600, image: 'https://images.unsplash.com/photo-1595854341625-f718345156a2?auto=format&fit=crop&q=80&w=800' },
  { id: 'd9', name: 'Deal 9', description: '6 Zinger Burger + 1.5 Liter Bottle', price: 1799, image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&q=80&w=800' },
  { id: 'd10', name: 'Deal 10', description: '5 Small Pizza + 12 Wings + 1.5 Liter Bottle', price: 3749, image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&q=80&w=800' },
];

export const VIDEOS: VideoContent[] = [
  {
    id: 'v1',
    title: 'Making of the Zinger',
    description: 'Watch how we prepare our signature crispy Zinger burgers fresh on order.',
    thumbnail: 'https://images.unsplash.com/photo-1610614819513-58e34989848b?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' 
  },
  {
    id: 'v2',
    title: 'Pizza Dough Masterclass',
    description: 'Fresh dough made daily. See the process behind the softness.',
    thumbnail: 'https://images.unsplash.com/photo-1574126154517-d1e0d89e7344?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    id: 'v3',
    title: 'Community Vibes',
    description: 'A look inside our restaurant during the busy weekend rush.',
    thumbnail: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  }
];
