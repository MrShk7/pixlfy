// import './App.css'
import Home from './pages/Home'
import { BrowserRouter, Route, Routes } from "react-router";
import { Login, CreateAccount, VerifyOTP, About, Profession, AboutStudio, Steps, SocialHandles } from './pages/auth'
import { Services } from './pages/services';
import 'bootstrap/dist/css/bootstrap.min.css';
import { CreatServices } from './pages/creat-service';
import { CardServices } from './pages/card-service';
import { Customers } from './pages/customers';
import { Bookings } from './pages/bookings';
import { Dashboard } from './pages/dashboard';
import { Profile } from './pages/profile';
import { WebisteBuilder } from './pages/website-builder';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/profession" element={<Profession />} />
        <Route path="/services" element={<Services />} />
        <Route path="/steps" element={<Steps />} />
        <Route path="/create-seracie" element={<CreatServices />} />
        <Route path="/service-cards" element={<CardServices />} />
        <Route path="/SocialHandles" element={<SocialHandles />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/website-builder" element={<WebisteBuilder />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
