import React from 'react';
import Header from './Header';
import { Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import Shop from './Pages/Shop';
import Category from './Pages/Category';
import AddProduct from './Pages/AddProduct';
import Cart from './Pages/Cart';
import Search from './Pages/Search';
import Link from './Pages/Link';
import Login from './Pages/Login';

function App() {
  return (
    <div>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/category" element={<Category />} />
        <Route path="/AddProduct" element={<AddProduct />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/search" element={<Search />} />
        <Route path="/like" element={<Link />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
}

export default App;