
export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  imageUrl: string;
}

export interface Category {
  name: string;
  imageUrl: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  location: string;
}
