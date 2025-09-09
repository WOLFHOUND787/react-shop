import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';

// Компоненты магазина
import StoreLayout from './store/StoreLayout';
import HomePage from './store/pages/HomePage';
import ProductPage from './store/pages/ProductPage';
import CatalogPage from './store/pages/CatalogPage';
import CartPage from './store/pages/CartPage';

// Компоненты админ-панели
import AdminLayout from './admin/AdminLayout';
import Dashboard from './admin/pages/Dashboard';
import ProductsAdmin from './admin/pages/ProductsAdmin';
import OrdersAdmin from './admin/pages/OrdersAdmin';

const App = () => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Маршруты для магазина */}
        <Route path="/" element={<StoreLayout />}>
          <Route index element={<HomePage />} />
          <Route
            path="product/:id"
            element={<ProductPage addToCart={addToCart} />}
          />
          <Route
            path="cart"
            element={<CartPage cart={cart} removeFromCart={removeFromCart} />}
          />
          <Route
            path="catalog"
            element={<CatalogPage/>}
          />
        </Route>

        {/* Маршруты для админ-панели */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<ProductsAdmin />} />
          <Route path="orders" element={<OrdersAdmin />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
