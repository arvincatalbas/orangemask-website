// React Router DOM
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Component Section
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop"

// Pages
import Home from "./pages/Home/Home";
import Projects from "./pages/Projects/Projects";
import TechStack from "./pages/Stack/TechStack";
import Contact from "./pages/Contact/Contact"

// Styles
import "./assets/styles/global.css"

function App() { 
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/tech-stack" element={<TechStack />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;