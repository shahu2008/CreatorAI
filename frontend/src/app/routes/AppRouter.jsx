import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "../../pages/LandingPage";
import LoginPage from "../../pages/LoginPage";
import RegisterPage from "../../pages/RegisterPage";
import DashboardPage from "../../pages/DashboardPage";
import ComponentPlayground from "../../pages/ComponentPlayground";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route
    path="/playground"
    element={<ComponentPlayground />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;