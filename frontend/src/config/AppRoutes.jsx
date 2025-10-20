import React from "react";
import { Routes, Route } from "react-router-dom";
import App from "../App";
import Home from "../components/Home";
import LoginUser from "../components/LoginUser";
import RegisterUser from "../components/RegisterUser";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<App />}>
        <Route index element={<Home />} />
        <Route path="login" element={<LoginUser />} />
        <Route path="register" element={<RegisterUser />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;