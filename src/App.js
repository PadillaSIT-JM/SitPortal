import { BrowserRouter, Routes, Route} from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NavBar from "./pages/NavBar";
import Services from "./pages/Services";

function App() {
  return (
    
    <div className="cent">
    <BrowserRouter>
    <NavBar/>
    <Routes>
      
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/services" element={<Services />}/>
    
    </Routes>
    </BrowserRouter>
    </div>
  );
}
export default App;

//<Button variant="primary">React Bootstrap Button</Button>;