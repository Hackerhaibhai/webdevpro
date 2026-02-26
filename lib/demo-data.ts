import { Product, Vendor } from './types';

export const categories = [
  { id: '1', name: 'Restaurants', icon: '🍔' },
  { id: '2', name: 'Food', icon: '🍕' },
  { id: '3', name: 'Kirana', icon: '🧺' },
  { id: '4', name: 'Grocery', icon: '🥦' },
];

export const vendors: Vendor[] = [
  { id: 'v1', name: 'Spice Route Kitchen', type: 'restaurant', rating: 4.6, approved: true, owner_id: 'u2' },
  { id: 'v2', name: 'Daily Needs Kirana', type: 'kirana', rating: 4.4, approved: true, owner_id: 'u3' },
  { id: 'v3', name: 'Green Basket Grocers', type: 'grocery', rating: 4.8, approved: true, owner_id: 'u4' },
];

export const products: Product[] = [
  { id: 'p1', vendor_id: 'v1', name: 'Paneer Tikka Wrap', price: 149, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950', category: 'Wraps', stock: 30, type: 'food' },
  { id: 'p2', vendor_id: 'v1', name: 'Veg Biryani Bowl', price: 199, image: 'https://images.unsplash.com/photo-1701579231305-d84d8af9b08a', category: 'Rice', stock: 20, type: 'food' },
  { id: 'p3', vendor_id: 'v2', name: 'Aashirvaad Atta 5kg', price: 280, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c', category: 'Flour', stock: 15, type: 'grocery' },
  { id: 'p4', vendor_id: 'v3', name: 'Fresh Tomato 1kg', price: 42, image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337', category: 'Vegetables', stock: 100, type: 'grocery' },
];
