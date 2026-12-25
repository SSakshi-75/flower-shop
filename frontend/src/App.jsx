import React from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar.jsx";
import Footer from "./components/Footer/Footer.jsx";
import BloomLoader from "./components/BloomLoader.jsx";
import Home from "./pages/Home/Home.jsx";
import Shop from "./pages/Shop/Shop.jsx";
import Categories from "./pages/Categories/Categories.jsx";
import CustomBouquet from "./pages/CustomBouquet/CustomBouquet.jsx";
import About from "./pages/About/About.jsx";
import Contact from "./pages/Contact/Contact.jsx";
import Login from "./pages/Login/Login.jsx";
import Cart from "./pages/Cart/Cart.jsx";
import AdminDashboard from "./Admin/AdminDashboard.jsx";
import AdminCategories from "./Admin/AdminCategories.jsx";
import AdminProducts from "./Admin/AdminProducts.jsx";
import AdminOrders from "./Admin/AdminOrders.jsx";
import AdminMessages from "./Admin/AdminMessages.jsx";
import AdminLogin from "./Admin/AdminLogin.jsx";

function ProtectedAdmin({ children }) {
  const isLoggedIn = localStorage.getItem("isAdminLoggedIn") === "true";
  return isLoggedIn ? children : <Navigate to="/admin/login" replace />;
}

function AppLayout() {
  const { pathname } = useLocation();
  const isAdminRoute = pathname.startsWith("/admin");

  return (
    <>
      {!isAdminRoute && <BloomLoader />}
      {!isAdminRoute && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/custom-bouquet" element={<CustomBouquet />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />} />

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <ProtectedAdmin>
              <AdminDashboard />
            </ProtectedAdmin>
          }
        />
        <Route
          path="/admin/categories"
          element={
            <ProtectedAdmin>
              <AdminCategories />
            </ProtectedAdmin>
          }
        />
        <Route
          path="/admin/products"
          element={
            <ProtectedAdmin>
              <AdminProducts />
            </ProtectedAdmin>
          }
        />
        <Route
          path="/admin/orders"
          element={
            <ProtectedAdmin>
              <AdminOrders />
            </ProtectedAdmin>
          }
        />
        <Route
          path="/admin/messages"
          element={
            <ProtectedAdmin>
              <AdminMessages />
            </ProtectedAdmin>
          }
        />
      </Routes>
      {!isAdminRoute && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;