import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Log";
import Reg from "./pages/Reg";
import Women from "./pages/Women";
import Mens from "./pages/Mens";
import Beauty from "./pages/Beauty";
import Genz from "./pages/Genz";
import Kids from "./pages/Kids";
import WishList from "./pages/WishList";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile";

const AppRoutes = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Log" element={<Login />} />
        <Route path="/Reg" element={<Reg />} />
        <Route path="/women" element={<Women />} />
        <Route path="/mens" element={<Mens />} />
        <Route path="/genz" element={<Genz />} />
        <Route path="/Beauty" element={<Beauty />} />
        <Route path="/kids" element={<Kids />} />
        <Route path="/wishlist" element={<WishList />} />
        <Route path="/Cart" element={<Cart />} />
        <Route path="/Profile" element={<Profile />} />
      </Routes>
    </>
  );
};

export default AppRoutes;