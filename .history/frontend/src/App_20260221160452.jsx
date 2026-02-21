import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home.js';
import ProductList from './pages/ProductList.js';
import ProductDetail from './pages/ProductDetail.js';
import Cart from './pages/Cart.js';
import Checkout from './pages/Checkout.js';
import VendorDashboard from './pages/VendorDashboard.js';
import AdminPanel from './pages/AdminPanel.js';
import Login from './pages/Login.js';
import Register from './pages/Register.js';
import ProtectedRoute from './components/ProtectedRoute.js';
import VendorProducts from './pages/VendorProducts.js';
import ProductForm from './pages/ProductForm.js';

export default function App(){
  return (
    <div className="app">
      <header>
        <Link to="/">Multivendor</Link>
        <nav>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/vendor">Vendor</Link>
          <Link to="/admin">Admin</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/products" element={<ProductList/>} />
          <Route path="/products/:id" element={<ProductDetail/>} />
          <Route path="/cart" element={<Cart/>} />
          <Route path="/checkout" element={<Checkout/>} />
          <Route path="/vendor" element={<ProtectedRoute role="vendor"><VendorDashboard/></ProtectedRoute>} />
          <Route path="/vendor/products" element={<ProtectedRoute role="vendor"><VendorProducts/></ProtectedRoute>} />
          <Route path="/vendor/products/new" element={<ProtectedRoute role="vendor"><ProductForm/></ProtectedRoute>} />
          <Route path="/vendor/products/:id/edit" element={<ProtectedRoute role="vendor"><ProductForm/></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute role="admin"><AdminPanel/></ProtectedRoute>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register/>} />
        </Routes>
      </main>
    </div>
  );
}
