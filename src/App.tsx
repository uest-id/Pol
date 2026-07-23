import { CartProvider } from '@/context/CartContext';
import { useRouter } from '@/router';
import { Layout } from '@/components/layout/Layout';
import { HomePage } from '@/pages/HomePage';
import { ShopPage } from '@/pages/ShopPage';
import { ProductDetailPage } from '@/pages/ProductDetailPage';
import { CartPage } from '@/pages/CartPage';
import { CheckoutPage } from '@/pages/CheckoutPage';
import { AboutPage } from '@/pages/AboutPage';
import { StoryPage } from '@/pages/StoryPage';
import { LookbookPage } from '@/pages/LookbookPage';
import { SizeGuidePage } from '@/pages/SizeGuidePage';
import { ShippingPage } from '@/pages/ShippingPage';
import { PrivacyPage } from '@/pages/PrivacyPage';
import { TermsPage } from '@/pages/TermsPage';
import { ContactPage } from '@/pages/ContactPage';

function Routes() {
  const route = useRouter();
  const path = route.path;

  if (path === '/') return <HomePage />;
  if (path === '/shop') return <ShopPage />;
  if (path === '/product') return <ProductDetailPage />;
  if (path === '/cart') return <CartPage />;
  if (path === '/checkout') return <CheckoutPage />;
  if (path === '/about') return <AboutPage />;
  if (path === '/story') return <StoryPage />;
  if (path === '/lookbook') return <LookbookPage />;
  if (path === '/size-guide') return <SizeGuidePage />;
  if (path === '/shipping') return <ShippingPage />;
  if (path === '/privacy') return <PrivacyPage />;
  if (path === '/terms') return <TermsPage />;
  if (path === '/contact') return <ContactPage />;

  return <HomePage />;
}

export default function App() {
  return (
    <CartProvider>
      <Layout>
        <Routes />
      </Layout>
    </CartProvider>
  );
}
