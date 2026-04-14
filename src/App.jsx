import { Routes, Route } from "react-router-dom"
import HomePage from "./pages/HomePage"
import AboutPage from "./pages/AboutPage"
import Roomspage from "./pages/Roomspage"
import DetailsPage from "./pages/DetailsPage"
import NotFoundPage from "./pages/NotFoundPage"
import OursPage from "./pages/OursPage"
import ContactPage from "./pages/ContactPage"


export default function App() {
  return (
    <>
      <Routes>  
        <Route path="/" element={<HomePage />} />
        <Route path="/About" element={<AboutPage />} />
        <Route path="/Rooms" element={<Roomspage />} />
        <Route path="/Details" element={<DetailsPage />} />
        <Route path="/Ours" element={<OursPage />} />
        <Route path="/Contact" element={<ContactPage />} /> 
        <Route path="/*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}
