import { useState } from 'react'
import { Route, Routes, Outlet } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Layout from './components/Layout';
import GuestRoute from './components/GuestRoute';
import ProtectedRoute from './components/ProtectedRoute';
import Placeholder from './pages/Placeholder';
import Providers from './pages/Providers';
import ProviderProfile from './pages/provider/ProviderProfile';
import Dashboard from './pages/provider/Dashboard';
import ProviderServices from './pages/provider/ProviderServices';
import ProviderAvailability from './pages/provider/ProviderAvailability';
import ProviderAppointments from './pages/provider/ProviderAppointments';
import RequireProviderProfile from './components/RequireProviderProfile';
import Home from './pages/Home';
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="register" element={<GuestRoute><Register /></GuestRoute>} />

        <Route path="providers" element={<Providers />} />
        <Route path="providers/:id" element={<Placeholder title="Provider" />} />

        <Route path="appointments"
          element={
            <ProtectedRoute role="customer">
              <Placeholder title="My appointments" />
            </ProtectedRoute>
          }
        />

        <Route path="provider" element={<ProtectedRoute role="provider"><Outlet /></ProtectedRoute>}>
          <Route path="profile" element={<ProviderProfile />} />
          <Route element={<RequireProviderProfile><Outlet /></RequireProviderProfile>}>
            <Route index element={<Dashboard />} />
            <Route path="services" element={<ProviderServices />} />
            <Route path="availability" element={<ProviderAvailability />} />
            <Route path="appointments" element={<ProviderAppointments />} />
          </Route>
        </Route>

        <Route path="*" element={<Placeholder title="Page not found" />} />
      </Route>
    </Routes>
  )
}

export default App
