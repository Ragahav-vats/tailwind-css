import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import RootLayout from "./assets/Components/RootLayout";
import Home from "./assets/Components/Home";
import  "./assets/css/style.css";
import ProductListing from "./assets/Components/ProductListing";
import About from "./assets/Components/About";
import Services from "./assets/Components/Services";
import ContactUs from "./assets/Components/ContactUs";

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <Routes>
      <Route element={<RootLayout/>}>
          <Route path="/" element={<Home/>}/>
          <Route path="products" element={<ProductListing/>}/>
          <Route path="about" element={<About/>}/>
          <Route path="services" element={<Services/>}/>
          <Route path="contact" element={<ContactUs/>}/>
      </Route>
    </Routes>
  </BrowserRouter>,
);

