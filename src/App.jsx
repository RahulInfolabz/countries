import Footer from "./Common/Footer"
import Header from "./Common/Header"
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Countries from "./Pages/Countries";
import Home from "./Pages/Home"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Universities from "./Pages/Universities";
import CountryDetails from "./Pages/CountryDetails";

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/countries" element={<Countries />} />
          <Route path="/universities" element={<Universities />} />
          <Route path="/countrydetails" element={<CountryDetails />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
