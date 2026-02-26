export type Role = 'customer' | 'vendor' | 'admin';

export type VendorType = 'restaurant' | 'kirana' | 'grocery';

export interface Vendor {
  id: string;
  name: string;
  type: VendorType;
  rating: number;
  approved: boolean;
  owner_id: string;
}

export interface Product {
  id: string;
  vendor_id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  type: 'food' | 'grocery';
}

export interface Order {
  id: string;
  user_id: string;
  status: 'placed' | 'accepted' | 'packed' | 'out_for_delivery' | 'delivered';
  total: number;
  address: string;
  created_at: string;
}
