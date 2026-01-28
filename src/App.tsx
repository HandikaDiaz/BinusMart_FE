import { BrowserRouter, Route, Routes } from 'react-router-dom';
import "./index.css";
import CartView from './modules/cart/views/cart-view';
import HomeView from './modules/home/views/home-view';
import DashboardLayout from './modules/main/layouts/main-layout';
import OrdersView from './modules/order/views/order-view';
import ProductDetailView from './modules/product/views/product-detail-view';
import ProductsView from './modules/product/views/product-view';
import { useAuth } from './hooks/use-auth';

declare global {
  interface Window {
    snap: any;
  }
}

function App() {
  const { user } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        {!user ? (
          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<HomeView />} />
            <Route path="/product/:id" element={<ProductDetailView />} />
          </Route>
        ) : (
          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<HomeView />} />
            <Route path="/products" element={<ProductsView />} />
            <Route path="/product/:id" element={<ProductDetailView />} />
            <Route path="/orders" element={<OrdersView />} />
            <Route path="/cart" element={<CartView />} />
          </Route>
        )}
      </Routes>
    </BrowserRouter>
  );
}

export default App
