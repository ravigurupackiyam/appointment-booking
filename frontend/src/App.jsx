import { useState } from 'react'
import { Route, Routes } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Layout from './components/Layout';
import GuestRoute from './components/GuestRoute';
import ProtectedRoute from './components/ProtectedRoute';
import Placeholder from './pages/Placeholder';
import Providers from './pages/Providers';
import ProviderDetail from './pages/ProviderDetail';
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

        <Route path="provider">
          <Route index element={<ProtectedRoute role="provider"><Placeholder title="Dashboard" /></ProtectedRoute>} />
          <Route path="services" element={<ProtectedRoute role="provider"><Placeholder title="Services" /></ProtectedRoute>} />
          <Route path="availability" element={<ProtectedRoute role="provider"><Placeholder title="Availability" /></ProtectedRoute>} />
          <Route path="appointments" element={<ProtectedRoute role="provider"><Placeholder title="Appointments" /></ProtectedRoute>} />
        </Route>

        <Route path="*" element={<Placeholder title="Page not found" />} />
      </Route>
    </Routes>
  )
}

export default App
