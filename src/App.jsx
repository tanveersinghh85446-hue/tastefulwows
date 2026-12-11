import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Home from "./Components/Home";
import Splash from "./Components/Splash";
import ScrollToTop from "./Components/ScrollToTop";
import WhatsAppFloat from "./Components/WhatsAppFloat";
import About from "./Pages/About";
import Services from "./Pages/Services";
import Menu from "./Pages/Menu";
import Gallery from "./Pages/Gallery";
import Book from "./Pages/Book";
import Contact from "./Pages/Contact";

export default function App() {
  const [splash, setSplash] = useState(() => {
    try {
      return !sessionStorage.getItem("tw-splash");
    } catch {
      return true;
    }
  });
  const done = () => {
    try {
      sessionStorage.setItem("tw-splash", "1");
    } catch {
      /* ignore */
    }
    setSplash(false);
  };

  return (
    <>
      {splash && <Splash onDone={done} />}
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/book" element={<Book />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
