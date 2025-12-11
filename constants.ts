import { Product } from './types';

export const CATEGORIES = ["All", "Electronics", "Fashion", "Home & Living", "Accessories"];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Wireless Noise-Canceling Headphones",
    price: 299.99,
    category: "Electronics",
    image: "https://picsum.photos/id/1/400/400",
    description: "Experience high-fidelity audio with industry-leading noise cancellation."
  },
  {
    id: 2,
    name: "Modern Minimalist Watch",
    price: 149.50,
    category: "Accessories",
    image: "https://picsum.photos/id/175/400/400",
    description: "A sleek timepiece for the modern professional. Water-resistant."
  },
  {
    id: 3,
    name: "Cotton Crew Neck T-Shirt",
    price: 24.99,
    category: "Fashion",
    image: "https://picsum.photos/id/177/400/400",
    description: "Premium cotton blend for maximum comfort and durability."
  },
  {
    id: 4,
    name: "Smart Home Speaker",
    price: 89.99,
    category: "Electronics",
    image: "https://picsum.photos/id/367/400/400",
    description: "Voice-controlled speaker with rich sound and smart home integration."
  },
  {
    id: 5,
    name: "Ergonomic Office Chair",
    price: 199.00,
    category: "Home & Living",
    image: "https://picsum.photos/id/3/400/400",
    description: "Designed for all-day comfort with adjustable lumbar support."
  },
  {
    id: 6,
    name: "Canvas Backpack",
    price: 45.00,
    category: "Accessories",
    image: "https://picsum.photos/id/250/400/400",
    description: "Durable canvas material with plenty of storage for your daily commute."
  },
  {
    id: 7,
    name: "Mechanical Keyboard",
    price: 120.00,
    category: "Electronics",
    image: "https://picsum.photos/id/180/400/400",
    description: "Tactile mechanical switches for the ultimate typing experience."
  },
  {
    id: 8,
    name: "Ceramic Coffee Mug Set",
    price: 35.00,
    category: "Home & Living",
    image: "https://picsum.photos/id/30/400/400",
    description: "Hand-crafted ceramic mugs, perfect for your morning brew."
  },
  {
    id: 9,
    name: "Denim Jacket",
    price: 79.99,
    category: "Fashion",
    image: "https://picsum.photos/id/338/400/400",
    description: "Classic style denim jacket that goes with everything."
  },
  {
    id: 10,
    name: "Sunglasses",
    price: 55.00,
    category: "Accessories",
    image: "https://picsum.photos/id/64/400/400",
    description: "UV protection with a stylish retro frame design."
  }
];

export const TAX_RATE = 0.05;