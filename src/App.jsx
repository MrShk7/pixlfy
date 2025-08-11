// import './App.css'
import Home from './pages/Home'
import { BrowserRouter, Route, Routes } from "react-router";
import { Login, CreateAccount, VerifyOTP, About, Profession, AboutStudio } from './pages/auth'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/About" element={<About />} />
        <Route path="/Profession" element={<Profession />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
