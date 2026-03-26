import { BrowserRouter as Rounter, Routes, Route } from "react-router-dom"
import { HelmetProvider } from 'react-helmet-async';
import WorkPage from "./Web Pages/WorkPage"
import CulturePage from "./Web Pages/CulturePage"
import CareersPage from "./Web Pages/CareersPage"
import Header from "./Components/Header"
import Footer from "./Components/Footer"
import ServicesPage from "./Web Pages/ServicesPage"
import HomePage from "./Web Pages/HomePage"
import AboutPage from "./Web Pages/AboutPage"
import ContactPage from "./Web Pages/ContactPage"
import ScrollTheTop from "./Components/ScrollTheTop";

function App() {

  return (
    <Rounter>
      <HelmetProvider>
        <ScrollTheTop />
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/aboutPage" element={<AboutPage />} />
          <Route path="/servicePage" element={<ServicesPage />} />
          <Route path="/workPage" element={<WorkPage />} />
          <Route path="/culturePage" element={<CulturePage />} />
          {/* <Route path="/careersPage" element={<CareersPage />} /> */}
          <Route path="/contactPage" element={<ContactPage />} />
        </Routes>
        <Footer />
      </HelmetProvider>
    </Rounter>
  )
}

export default App
