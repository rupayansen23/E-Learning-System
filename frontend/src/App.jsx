import { Routes, Route } from "react-router";
import Homepage from "./pages/Homepage";
import Loginpage from "./pages/Loginpage";

export default function App() {
  return(
    <Routes>
    <Route path="/" element={<Homepage></Homepage>}></Route>
    <Route path="/login" element={<Loginpage></Loginpage>}></Route>
  </Routes>
  )
}