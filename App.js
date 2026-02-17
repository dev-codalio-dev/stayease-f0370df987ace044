
import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HeroUIProvider } from "@heroui/react";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Searchresults from "./pages/Searchresults";
import Properties from "./pages/Properties";
import Propertydetail from "./pages/Propertydetail";
import Mybookings from "./pages/Mybookings";
import Profile from "./pages/Profile";
import Hostdashboard from "./pages/Hostdashboard";
import Hostlistings from "./pages/Hostlistings";
import Hostbookings from "./pages/Hostbookings";
import Hostpayments from "./pages/Hostpayments";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <HeroUIProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
                  <Route path="/" element={<Landing />} />
      <Route path="/search" element={<Searchresults />} />
      <Route path="/properties" element={<Properties />} />
      <Route path="/properties/:id" element={<Propertydetail />} />
      <Route path="/my-bookings" element={<Mybookings />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/host" element={<Hostdashboard />} />
      <Route path="/host/listings" element={<Hostlistings />} />
      <Route path="/host/bookings" element={<Hostbookings />} />
      <Route path="/host/payments" element={<Hostpayments />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </HeroUIProvider>
  );
}

export default App;
