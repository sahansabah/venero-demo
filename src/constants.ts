export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  category: 'cosmetics' | 'clothing' | 'jewelry';
  tag?: 'New Arrivals' | 'Best Sellers' | 'Special Offers';
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: '10-Pc Lip Color Bundle',
    brand: 'VENERO',
    price: 399,
    originalPrice: 659,
    image: 'https://images.unsplash.com/photo-1586776977607-310e9c725c37?auto=format&fit=crop&q=80&w=400',
    rating: 5,
    category: 'cosmetics',
    tag: 'New Arrivals'
  },
  {
    id: '2',
    name: 'Complete Foundation Kit',
    brand: 'VENERO',
    price: 599,
    originalPrice: 899,
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?auto=format&fit=crop&q=80&w=400',
    rating: 5,
    category: 'cosmetics',
    tag: 'New Arrivals'
  },
  {
    id: '3',
    name: 'Sponge Master Kit',
    brand: 'VENERO',
    price: 999,
    originalPrice: 1599,
    image: 'https://images.unsplash.com/photo-1512496011931-a2c388278ab1?auto=format&fit=crop&q=80&w=400',
    rating: 5,
    category: 'cosmetics',
    tag: 'New Arrivals'
  },
  {
    id: '4',
    name: 'Silk Scarf Set',
    brand: 'VENERO',
    price: 999,
    originalPrice: 1299,
    image: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&q=80&w=400',
    rating: 5,
    category: 'clothing',
    tag: 'New Arrivals'
  },
  {
    id: '5',
    name: 'Bundled Pajama Set',
    brand: 'VENERO',
    price: 1299,
    originalPrice: 1899,
    image: 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&q=80&w=400',
    rating: 5,
    category: 'clothing',
    tag: 'New Arrivals'
  },
  {
    id: '6',
    name: 'Gold Essence Serum',
    brand: 'VENERO',
    price: 899,
    originalPrice: 1299,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=400',
    rating: 5,
    category: 'cosmetics',
    tag: 'Best Sellers'
  },
  {
    id: '7',
    name: 'Rose Quartz Roller',
    brand: 'VENERO',
    price: 499,
    originalPrice: 799,
    image: 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&q=80&w=400',
    rating: 5,
    category: 'cosmetics',
    tag: 'Best Sellers'
  },
  {
    id: '8',
    name: 'Matte Nail Polish Set',
    brand: 'VENERO',
    price: 299,
    originalPrice: 499,
    image: 'https://images.unsplash.com/photo-1636019281327-499465680000?auto=format&fit=crop&q=80&w=400',
    rating: 5,
    category: 'cosmetics',
    tag: 'Special Offers'
  }
];
