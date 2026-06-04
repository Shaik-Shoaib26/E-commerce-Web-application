import { Product } from '../types';

export const categories = ['Electronics', 'Fashion', 'Home', 'Sports', 'Books'];

export const products: Product[] = [
  // Electronics
  { id: 'e1', name: 'Ultra-thin Laptop 15"', description: 'Powerful, ultra-thin laptop with 16GB RAM and 512GB SSD.', price: 130000.00, category: 'Electronics', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80', rating: 4.8, reviews: 342, stock: 45, featured: true },
  { id: 'e2', name: 'Wireless Noise-Canceling Headphones', description: 'Industry-leading noise cancellation with over 30 hours of battery life.', price: 24900.00, category: 'Electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80', rating: 4.7, reviews: 1024, stock: 80, featured: true },
  { id: 'e3', name: 'Smartphone Pro Max', description: 'The latest pro max smartphone with an incredible camera system.', price: 82500.00, category: 'Electronics', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80', rating: 4.9, reviews: 2154, stock: 120 },
  { id: 'e4', name: '4K Action Camera', description: 'Waterproof 4K action camera for extreme sports and adventures.', price: 20500.00, category: 'Electronics', image: 'https://images.unsplash.com/photo-1512790182412-b19e6d62bc39?w=800&q=80', rating: 4.5, reviews: 456, stock: 25 },
  { id: 'e5', name: 'Smartwatch Series 8', description: 'Advanced smartwatch with health tracking and cellular connectivity.', price: 32900.00, category: 'Electronics', image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&q=80', rating: 4.6, reviews: 890, stock: 65, featured: true },
  
  // Fashion
  { id: 'f1', name: 'Minimalist Leather Watch', description: 'Elegant crafted leather watch with a sleek black dial.', price: 2500.00, category: 'Fashion', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80', rating: 4.4, reviews: 210, stock: 40 },
  { id: 'f2', name: 'Classic Aviator Sunglasses', description: 'Premium UV400 aviator sunglasses with polarized lenses.', price: 750.00, category: 'Fashion', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80', rating: 4.7, reviews: 540, stock: 150 },
  { id: 'f3', name: 'Denim Jacket vintage wash', description: 'Classic fit denim jacket in a stylish vintage wash.', price: 6500.00, category: 'Fashion', image: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=800&q=80', rating: 4.5, reviews: 320, stock: 85, featured: true },
  { id: 'f4', name: 'Comfortable Running Sneakers', description: 'Lightweight and breathable running sneakers for everyday wear.', price: 3500.00, category: 'Fashion', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80', rating: 4.8, reviews: 1120, stock: 95 },
  { id: 'f5', name: 'Luxury Leather Backpack', description: 'Handcrafted leather backpack with padded laptop compartment.', price: 5000.00, category: 'Fashion', image: 'https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?w=800&q=80', rating: 4.9, reviews: 145, stock: 20 },

  // Home
  { id: 'h1', name: 'Ceramic Coffee Mug', description: 'Handmade ceramic mug, perfect for your morning brew.', price: 150.00, category: 'Home', image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80', rating: 4.9, reviews: 85, stock: 200 },
  { id: 'h2', name: 'Aromatherapy Essential Oil Diffuser', description: 'Ultrasonic diffuser with 7 ambient light settings.', price: 349.00, category: 'Home', image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80', rating: 4.6, reviews: 512, stock: 75 },
  { id: 'h3', name: 'Soft Cotton Bed Sheets', description: '100% Egyptian cotton bed sheets, ultra-soft and breathable.', price: 799.00, category: 'Home', image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80', rating: 4.8, reviews: 1205, stock: 110, featured: true },
  { id: 'h4', name: 'Nordic Lounge Chair', description: 'Minimalist lounge chair with wooden accents and comfortable cushioning.', price: 2000.00, category: 'Home', image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80', rating: 4.5, reviews: 94, stock: 15 },
  { id: 'h5', name: 'Indoor Potted Plant', description: 'Low-maintenance snake plant in a decorative ceramic pot.', price: 125.00, category: 'Home', image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&q=80', rating: 4.7, reviews: 230, stock: 50 },

  // Sports
  { id: 's1', name: 'Yoga Mat with Alignment Lines', description: 'Eco-friendly, non-slip yoga mat with posture alignment markers.', price: 275.00, category: 'Sports', image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80', rating: 4.8, reviews: 670, stock: 120 },
  { id: 's2', name: 'Adjustable Dumbbell Set', description: 'Space-saving adjustable dumbbells up to 50 lbs each.', price: 16500.00, category: 'Sports', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80', rating: 4.9, reviews: 345, stock: 30, featured: true },
  { id: 's3', name: 'Stainless Steel Water Bottle', description: 'Vacuum insulated water bottle keeps drinks cold for 24 hours.', price: 89.00, category: 'Sports', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&q=80', rating: 4.7, reviews: 1500, stock: 300 },
  { id: 's4', name: 'Tennis Racket Pro', description: 'Professional grade tennis racket for advanced players.', price: 8000.00, category: 'Sports', image: 'https://images.unsplash.com/photo-1622163642998-1ea32b0bbc67?w=800&q=80', rating: 4.6, reviews: 110, stock: 45 },
  { id: 's5', name: 'Fitness Tracking Ring', description: 'Sleek smart ring tracking sleep, readiness, and activity.', price: 1200.00, category: 'Sports', image: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Ring_Gesture_Control_Device_for_Smart_Devices_%2816676061480%29.jpg', rating: 4.5, reviews: 260, stock: 85 },

  // Books
  { id: 'b1', name: 'The Design of Everyday Things', description: 'A primer on how and why some products satisfy customers while others frustrate them.', price: 100.00, category: 'Books', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&q=80', rating: 4.9, reviews: 850, stock: 150 },
  { id: 'b2', name: 'Clean Code: A Handbook', description: 'Noted software expert, Robert C. Martin, presents a revolutionary paradigm with Clean Code.', price: 380.00, category: 'Books', image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800&q=80', rating: 4.8, reviews: 1432, stock: 90, featured: true },
  { id: 'b3', name: 'Atomic Habits', description: 'An Easy & Proven Way to Build Good Habits & Break Bad Ones.', price: 230.00, category: 'Books', image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=800&q=80', rating: 4.9, reviews: 5200, stock: 400 },
  { id: 'b4', name: 'Thinking, Fast and Slow', description: 'The internationally bestselling book by Daniel Kahneman.', price: 175.00, category: 'Books', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&q=80', rating: 4.6, reviews: 3100, stock: 220 },
   { id: 'b5', name: 'The Creative Act', description: 'A Way of Being by Rick Rubin. A beautiful and inspiring book on creativity.', price: 400.00, category: 'Books', image: 'https://images.unsplash.com/photo-1513001900722-370f803f498d?w=800&q=80', rating: 4.8, reviews: 750, stock: 180 }
];
