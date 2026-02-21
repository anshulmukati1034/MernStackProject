import React from 'react';
import './App.css';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home.jsx';
import ProductList from './pages/ProductList.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import VendorDashboard from './pages/VendorDashboard.jsx';
import AdminPanel from './pages/AdminPanel.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import VendorProducts from './pages/VendorProducts.jsx';
import ProductForm from './pages/ProductForm.jsx';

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
