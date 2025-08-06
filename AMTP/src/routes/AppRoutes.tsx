// AppRoutes.tsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import TejidoyPuntoScreen from "../Screens/TejidoyPuntoScreen";
import HomeScreen from "../Screens/HomeScreen";
import PantsQualityScreen from "../Screens/PantsQualityScreen";

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<HomeScreen />} />
      <Route path="/uploadTejidoPunto" element={<TejidoyPuntoScreen />} />
      <Route path="/inicio" element={<HomeScreen />} />
      <Route path="/uploadDenim" element={<PantsQualityScreen />} />
    </Routes>
  );
};

export default AppRoutes;
