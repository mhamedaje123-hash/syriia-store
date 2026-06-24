export type UserRole = 'user' | 'admin';
export type TopupStatus = 'pending' | 'approved' | 'rejected';
export type ChargeStatus = 'pending' | 'approved' | 'rejected';
export type TransactionType = 'topup' | 'charge' | 'adjustment' | 'refund';

export interface Banner {
  id: string;
  title: string;
  body_text: string;
  image_url: string;
  link_url: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
}

export interface Profile {
  id: string;
  email: string | null;
  username: string | null;
  avatar_url: string | null;
  wallet_balance: number;
  total_spend: number;
  role: UserRole;
  user_number: number | null;
  plain_password: string | null;
  pin_code: string | null;
  created_at: string;
}

export interface VipTier {
  id: string;
  name: string;
  min_spend: number;
  discount_percent: number;
  sort_order: number;
  created_at: string;
}

export interface SubCategory {
  id: string;
  category_id: string;
  name: string;
  description: string | null;
  icon: string | null;
  image_url: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  description: string | null;
  icon: string | null;
  image_url: string | null;
  custom_text: string | null;
  sort_order: number;
  is_active: boolean;
  price: number | null;
  created_at: string;
}

export interface Product {
  id: string;
  category_id: string;
  sub_category_id: string | null;
  name: string;
  image_url: string | null;
  description: string | null;
  custom_text: string | null;
  id_label: string | null;
  id_placeholder: string | null;
  is_active: boolean;
  sort_order: number;
  tier_display_type: 'grid' | 'list';
  created_at: string;
  tiers?: ProductTier[];
  category?: Category;
}

export interface ProductTier {
  id: string;
  product_id: string;
  name: string;
  price: number;
  sort_order: number;
  image_url: string | null;
  created_at: string;
}

export interface PaymentMethod {
  id: string;
  name: string;
  image_url: string | null;
  account_number: string | null;
  transfer_code: string | null;
  note: string | null;
  min_amount: number;
  is_active: boolean;
  sort_order: number;
  created_at: string;
}

export interface WalletTopupRequest {
  id: string;
  user_id: string;
  amount: number;
  payment_method_id: string | null;
  transfer_reference: string | null;
  proof_image_url: string | null;
  status: TopupStatus;
  admin_note: string | null;
  created_at: string;
  updated_at: string;
  profile?: Profile;
  payment_method?: PaymentMethod;
}

export interface ChargeOrder {
  id: string;
  order_number: number;
  user_id: string;
  product_id: string | null;
  tier_id: string | null;
  product_name: string;
  tier_name: string;
  amount: number;
  game_id: string;
  status: ChargeStatus;
  admin_note: string | null;
  created_at: string;
  updated_at: string;
  profile?: Profile;
  product?: Product;
  tier?: ProductTier;
}

export interface Transaction {
  id: string;
  user_id: string;
  type: TransactionType;
  amount: number;
  description: string | null;
  reference_id: string | null;
  created_at: string;
  profile?: Profile;
}

export interface Favorite {
  id: string;
  user_id: string;
  product_id: string;
  created_at: string;
  product?: Product;
}

export interface SiteSetting {
  key: string;
  value: string | null;
  updated_at: string;
}
