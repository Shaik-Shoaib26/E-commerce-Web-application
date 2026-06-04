export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  stock: number;
  featured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}
