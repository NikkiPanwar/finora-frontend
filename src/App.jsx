import { BrowserRouter, Routes, Route , Navigate} from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element ={<Home/>}/>
        <Route path="/men" element={<MensCollection/>}/>
        <Route path="/women" element={<WomensCollection/>}/>
        <Route path ="/kid" element={<KidsCollection/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App; 
