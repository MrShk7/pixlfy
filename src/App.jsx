// import './App.css'
import Home from './pages/Home'
import { BrowserRouter, Route, Routes } from "react-router";
import { Login, CreateAccount, About, Step1, Step2, Step3, Step4 } from './pages/auth'
import { Services } from './pages/services';
import 'bootstrap/dist/css/bootstrap.min.css';
import './assets/css/animations.css';
import { CreatServices } from './pages/creat-service';
import { CardServices } from './pages/card-service';
import { Customers } from './pages/customers';
import { Bookings } from './pages/bookings';
import { Dashboard } from './pages/dashboard';
import { Profile } from './pages/profile';
import ProtectedRoute from './components/ProtectedRoute'
import { Provider } from 'react-redux'
import store from './store'

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/create-account" element={<CreateAccount />} />
          <Route path="/step1" element={<ProtectedRoute element={<Step1 />} />} />
          <Route path="/step2" element={<ProtectedRoute element={<Step2 />} />} />
          <Route path="/step3" element={<ProtectedRoute element={<Step3 />} />} />
          <Route path="/step4" element={<ProtectedRoute element={<Step4 />} />} />
          <Route path="/services" element={<ProtectedRoute element={<Services />} />} />
          <Route path="/create-service" element={<ProtectedRoute element={<CreatServices />} />} />
          <Route path="/service-cards" element={<ProtectedRoute element={<CardServices />} />} />
          <Route path="/customers" element={<ProtectedRoute element={<Customers />} />} />
          <Route path="/bookings" element={<ProtectedRoute element={<Bookings />} />} />
          <Route path="/dashboard" element={<ProtectedRoute element={<Dashboard />} />} />
          <Route path="/profile" element={<ProtectedRoute element={<Profile />} />} />
          {/* <Route path="/website-builder" element={<ProtectedRoute element={<WebisteBuilder />} />} /> */}
        </Routes>
      </BrowserRouter>
    </Provider>
  )
}

export default App
