
import type { Product, Category, Testimonial } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'The Artisan Sofa',
    category: 'Living Room',
    price: 1899,
    description: 'A plush, handcrafted sofa with a solid oak frame and linen upholstery. Perfect for modern and classic interiors.',
    imageUrl: 'https://picsum.photos/seed/sofa/800/600',
  },
  {
    id: 2,
    name: 'Heirloom Dining Table',
    category: 'Dining',
    price: 2500,
    description: 'A magnificent solid walnut dining table that seats eight. Its timeless design is meant to be passed down through generations.',
    imageUrl: 'https://picsum.photos/seed/table/800/600',
  },
  {
    id: 3,
    name: 'Serenity Bed Frame',
    category: 'Bedroom',
    price: 1550,
    description: 'A minimalist queen-sized bed frame made from reclaimed teak, featuring a natural oil finish and a low-profile design.',
    imageUrl: 'https://picsum.photos/seed/bed/800/600',
  },
  {
    id: 4,
    name: 'Nomad\'s Bookshelf',
    category: 'Living Room',
    price: 980,
    description: 'A modular shelving unit in dark-stained ash, perfect for displaying your favorite books and treasures.',
    imageUrl: 'https://picsum.photos/seed/shelf/800/600',
  },
  {
    id: 5,
    name: 'The Scholar\'s Desk',
    category: 'Office',
    price: 1200,
    description: 'An elegant writing desk with tapered legs and a smooth maple surface. Features two discreet drawers for storage.',
    imageUrl: 'https://picsum.photos/seed/desk/800/600',
  },
  {
    id: 6,
    name: 'Fireside Armchair',
    category: 'Living Room',
    price: 850,
    description: 'A cozy, high-back armchair upholstered in rich, top-grain leather. The perfect companion for a good book.',
    imageUrl: 'https://picsum.photos/seed/armchair/800/600',
  }
];

export const CATEGORIES: Category[] = [
  {
    name: 'Living Room',
    imageUrl: 'https://picsum.photos/seed/livingroom/600/800',
  },
  {
    name: 'Bedroom',
    imageUrl: 'https://picsum.photos/seed/bedroom/600/800',
  },
  {
    name: 'Dining',
    imageUrl: 'https://picsum.photos/seed/dining/600/800',
  },
  {
    name: 'Office',
    imageUrl: 'https://picsum.photos/seed/office/600/800',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "The quality of the timber is unparalleled. Our new dining table is the centerpiece of our home and we couldn't be happier.",
    author: 'Eleanor Vance',
    location: 'Maple Creek',
  },
  {
    quote: "Hiramoni's customer service was as exceptional as their craftsmanship. They helped us choose the perfect sofa for our living room.",
    author: 'Marcus Thorne',
    location: 'Willowdale',
  },
  {
    quote: "I've purchased several pieces over the years, and each one is a work of art. This is furniture that truly lasts a lifetime.",
    author: 'Isabelle Reed',
    location: 'Oak Haven',
  },
];
