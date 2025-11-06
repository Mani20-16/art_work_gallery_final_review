import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Artworks from "./pages/Artworks";
import ArtworkDetail from "./pages/ArtworkDetail";
import ArtistDashboard from "./pages/ArtistDashboard";
import CuratorDashboard from "./pages/CuratorDashboard";
import AdminPanel from "./pages/AdminPanel";
import VirtualTour from "./pages/VirtualTour";
import Login from "./pages/Login";
import Register from "./pages/Register";

export default function RoutesView() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/artworks" element={<Artworks />} />
      <Route path="/artworks/:id" element={<ArtworkDetail />} />
      <Route path="/artist" element={<ArtistDashboard />} />
      <Route path="/curator" element={<CuratorDashboard />} />
      <Route path="/admin" element={<AdminPanel />} />
      <Route path="/tour" element={<VirtualTour />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}
