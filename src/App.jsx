import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import MensCollection from "./pages/MensCollection";
import WomensCollection from "./pages/WomensCollection";
import KidsCollection from "./pages/KidsCollection";
import OthersCollection from "./pages/OthersCollection";
import ProductDetailsPage from "./pages/ProductDetailsPage";


function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Home />} />
        <Route path="/men" element={<MensCollection />} />
        <Route path="/women" element={<WomensCollection />} />
        <Route path="/kid" element={<KidsCollection />} />
        <Route path="/other" element={<OthersCollection />} />
        <Route path="/product/:productId" element={<ProductDetailsPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App; 
