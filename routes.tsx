// Route definitions - actual routing is handled in App.tsx
export interface RouteConfig {
  name: string;
  path: string;
  public?: boolean;
  requireAdmin?: boolean;
}

export const routes: RouteConfig[] = [
  { name: 'الرئيسية', path: '/' },
  { name: 'تسجيل الدخول', path: '/login', public: true },
  { name: 'القسم', path: '/category/:id' },
  { name: 'الفئة الفرعية', path: '/subcategory/:id' },
  { name: 'المنتج', path: '/product/:id' },
  { name: 'المحفظة', path: '/wallet' },
  { name: 'دفعاتي', path: '/topup-history' },
  { name: 'مفضلتي', path: '/favorites' },
  { name: 'طلباتي', path: '/orders' },
  { name: 'التواصل', path: '/contact' },
  { name: 'لوحة التحكم', path: '/admin', requireAdmin: true },
  { name: 'العملاء', path: '/admin/customers', requireAdmin: true },
  { name: 'الأقسام', path: '/admin/categories', requireAdmin: true },
  { name: 'المنتجات', path: '/admin/products', requireAdmin: true },
  { name: 'طرق الدفع', path: '/admin/payment-methods', requireAdmin: true },
  { name: 'طلبات شحن المحفظة', path: '/admin/topup-requests', requireAdmin: true },
  { name: 'طلبات الشحن', path: '/admin/charge-orders', requireAdmin: true },
  { name: 'العمليات', path: '/admin/transactions', requireAdmin: true },
  { name: 'البانر', path: '/admin/banner', requireAdmin: true },
  { name: 'تخصيص النصوص', path: '/admin/text-customization', requireAdmin: true },
  { name: 'إعدادات الدعم', path: '/admin/support', requireAdmin: true },
  { name: 'نظام VIP', path: '/admin/vip', requireAdmin: true },
];
