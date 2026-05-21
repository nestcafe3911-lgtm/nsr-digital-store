export interface Category {
  id: string;
  name: string;
  slug: string;
  parent: string;
  itemCount: number;
  order: number;
  iconType: 'php' | 'google' | 'excel' | 'template';
}

export interface ProductFile {
  name: string;
  size: string;
  version: string;
  uploadedAt: string;
  changelog: string;
}

export interface Product {
  id: string;
  title: string;
  category: string; // matches Category name (e.g., 'Google Apps Script')
  price: number;
  imageUrl: string;
  videoUrl?: string; // Optional MP4 loop video link
  description: string;
  vipDownloadFree: boolean;
  downloads: number;
  status: 'published' | 'draft';
  files: ProductFile[];
}

export interface ProductBundle {
  id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice: number;
  products: Product[];
  itemsCount: number;
  vipDownloadFree: boolean;
  status: 'active' | 'inactive';
}

export interface FlashSale {
  id: string;
  productId: string;
  flashPrice: number;
  originalPrice: number;
  discountPercentage: number;
  endTime: string; // ISO string
  totalSlots: number;
  claimedSlots: number;
  status: 'active' | 'inactive';
}

export interface CartItem {
  product?: Product;
  bundle?: ProductBundle;
  quantity: number;
  isBundle: boolean;
}

export interface Order {
  id: string;
  invoiceId: string;
  date: string;
  items: {
    name: string;
    price: number;
    category: string;
    isBundle: boolean;
  }[];
  subtotal: number;
  discountCode?: string;
  discountAmountHeight?: number;
  total: number;
  status: 'pending' | 'paid' | 'cancelled';
  customerName: string;
  customerEmail: string;
  customerNote?: string;
  paymentMethod: 'promptpay' | 'scb' | 'kbank';
  qrCodeSetup: boolean;
  promptpayId: string;
  paidAt?: string;
}

export interface VipPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  durationDays: number;
  bonusPoints: number;
  displayOrder: number;
  isActive: boolean;
  membersCount: number;
}

export interface ProductReview {
  id: string;
  productName: string;
  customerName: string;
  rating: number;
  comment: string;
  status: 'pending' | 'approved' | 'rejected';
  date: string;
}
