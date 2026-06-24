import React, { Suspense, lazy, Component } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { CurrencyProvider } from '@/contexts/CurrencyContext';
import { RouteGuard } from '@/components/common/RouteGuard';
import { useMaintenance } from '@/hooks/use-maintenance';
import { Gamepad2 } from 'lucide-react';

// ErrorBoundary: تمسك أخطاء "Failed to fetch dynamically imported module" وتُعيد تحميل الصفحة
class LazyErrorBoundary extends Component<{ children: React.ReactNode }, { errored: boolean }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { errored: false };
  }
  static getDerivedStateFromError() { return { errored: true }; }
  componentDidCatch(error: Error) {
    if (error.message?.includes('Failed to fetch dynamically imported module') ||
        error.message?.includes('dynamically imported module')) {
      // إعادة تحميل تلقائية عند فشل جلب الوحدة (عادةً بعد نشر جديد)
      window.location.reload();
    }
  }
  render() {
    if (this.state.errored) return null;
    return this.props.children;
  }
}

// Customer pages
const LoginPage = lazy(() => import('@/pages/auth/LoginPage'));
const HomePage = lazy(() => import('@/pages/HomePage'));
const CategoryPage = lazy(() => import('@/pages/CategoryPage'));
const SubCategoryPage = lazy(() => import('@/pages/SubCategoryPage'));
const ProductPage = lazy(() => import('@/pages/ProductPage'));
const WalletPage = lazy(() => import('@/pages/WalletPage'));
const TopupHistoryPage = lazy(() => import('@/pages/TopupHistoryPage'));
const OrdersPage = lazy(() => import('@/pages/OrdersPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const MaintenancePage = lazy(() => import('@/pages/MaintenancePage'));

// Admin pages
const AdminDashboard = lazy(() => import('@/pages/admin/AdminDashboard'));
const AdminCustomers = lazy(() => import('@/pages/admin/AdminCustomers'));
const AdminCategories = lazy(() => import('@/pages/admin/AdminCategories'));
const AdminProducts = lazy(() => import('@/pages/admin/AdminProducts'));
const AdminPaymentMethods = lazy(() => import('@/pages/admin/AdminPaymentMethods'));
const AdminTopupRequests = lazy(() => import('@/pages/admin/AdminTopupRequests'));
const AdminChargeOrders = lazy(() => import('@/pages/admin/AdminChargeOrders'));
const AdminTransactions = lazy(() => import('@/pages/admin/AdminTransactions'));
const AdminBanner = lazy(() => import('@/pages/admin/AdminBanner'));
const AdminTextCustomization = lazy(() => import('@/pages/admin/AdminTextCustomization'));
const AdminSupport = lazy(() => import('@/pages/admin/AdminSupport'));
const FavoritesPage = lazy(() => import('@/pages/FavoritesPage'));
const AdminVip = lazy(() => import('@/pages/admin/AdminVip'));

const PageLoader = () => (
  <div className="min-h-screen bg-background flex items-center justify-center" dir="rtl">
    <div className="relative w-14 h-14">
      <div className="absolute inset-0 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      <div className="absolute inset-0 flex items-center justify-center">
        <Gamepad2 className="h-6 w-6 text-primary" />
      </div>
    </div>
  </div>
);

// إعادة توجيه الأدمن بعيداً عن صفحة الصيانة
const MaintenancePageGuard = ({ children }: { children: React.ReactNode }) => {
  const { user, profile, loading } = useAuth();
  if (loading) return null;
  if (user && profile?.role === 'admin') return <Navigate to="/admin" replace />;
  return <>{children}</>;
};
const MaintenanceCheck = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const { user, profile, loading: authLoading } = useAuth();
  const { maintenance, loading: mLoading } = useMaintenance();

  const isExempt =
    location.pathname === '/maintenance' ||
    location.pathname === '/login' ||
    location.pathname.startsWith('/admin');

  if (authLoading || mLoading) return null;

  // يُحوَّل فقط المستخدم المسجل وغير الأدمن عند تفعيل الصيانة
  if (maintenance && !isExempt && user && profile?.role !== 'admin') {
    return <Navigate to="/maintenance" replace />;
  }

  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <CurrencyProvider>
        <Router>
        <AuthProvider>
          <LazyErrorBoundary>
          <Suspense fallback={<PageLoader />}>
            <MaintenanceCheck>
            <Routes>
              {/* صفحة الصيانة — محمية من الأدمن */}
              <Route path="/maintenance" element={<MaintenancePageGuard><MaintenancePage /></MaintenancePageGuard>} />

              {/* تسجيل الدخول */}
              <Route path="/login" element={<LoginPage />} />

              {/* الرئيسية */}
              <Route path="/" element={<HomePage />} />

              {/* Protected customer routes */}
              <Route path="/category/:id" element={<RouteGuard><CategoryPage /></RouteGuard>} />
              <Route path="/subcategory/:id" element={<RouteGuard><SubCategoryPage /></RouteGuard>} />
              <Route path="/product/:id" element={<RouteGuard><ProductPage /></RouteGuard>} />
              <Route path="/wallet" element={<RouteGuard><WalletPage /></RouteGuard>} />
              <Route path="/topup-history" element={<RouteGuard><TopupHistoryPage /></RouteGuard>} />
              <Route path="/orders" element={<RouteGuard><OrdersPage /></RouteGuard>} />
              <Route path="/contact" element={<RouteGuard><ContactPage /></RouteGuard>} />
              <Route path="/favorites" element={<RouteGuard><FavoritesPage /></RouteGuard>} />

              {/* Protected admin routes — الأدمن لا يتأثر بوضع الصيانة */}
              <Route path="/admin" element={<RouteGuard requireAdmin><AdminDashboard /></RouteGuard>} />
              <Route path="/admin/customers" element={<RouteGuard requireAdmin><AdminCustomers /></RouteGuard>} />
              <Route path="/admin/categories" element={<RouteGuard requireAdmin><AdminCategories /></RouteGuard>} />
              <Route path="/admin/products" element={<RouteGuard requireAdmin><AdminProducts /></RouteGuard>} />
              <Route path="/admin/payment-methods" element={<RouteGuard requireAdmin><AdminPaymentMethods /></RouteGuard>} />
              <Route path="/admin/topup-requests" element={<RouteGuard requireAdmin><AdminTopupRequests /></RouteGuard>} />
              <Route path="/admin/charge-orders" element={<RouteGuard requireAdmin><AdminChargeOrders /></RouteGuard>} />
              <Route path="/admin/transactions" element={<RouteGuard requireAdmin><AdminTransactions /></RouteGuard>} />
              <Route path="/admin/banner" element={<RouteGuard requireAdmin><AdminBanner /></RouteGuard>} />
              <Route path="/admin/text-customization" element={<RouteGuard requireAdmin><AdminTextCustomization /></RouteGuard>} />
              <Route path="/admin/support" element={<RouteGuard requireAdmin><AdminSupport /></RouteGuard>} />
              <Route path="/admin/vip" element={<RouteGuard requireAdmin><AdminVip /></RouteGuard>} />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            </MaintenanceCheck>
          </Suspense>
          </LazyErrorBoundary>
          <Toaster richColors position="top-center" />
        </AuthProvider>
        </Router>
      </CurrencyProvider>
    </ThemeProvider>
  );
};

export default App;
