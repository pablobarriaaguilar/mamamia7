import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import Nav from './components/Nav'
import CartPage from './pages/CartPage'
import LoginPage from './pages/LoginPage'
import FormularioPage from './pages/Formulario'
import ProfilePage from './pages/ProfilePage'
import LogoutPage from './pages/LogoutPage'
import Pizza from './components/Pizza'
import { Route, Routes } from 'react-router-dom'
import CartProvider from './context/CartContext'

import './App.css'

import 'bootstrap/dist/css/bootstrap.min.css';
import NotFoundPage from './pages/NotFoundPage'

function App() {
  const [count, setCount] = useState(0)

  return (

<>
<CartProvider>
<Nav />
<Routes>
<Route
path="/"
element={<HomePage />}
/>

<Route
path="/login"
element={<LoginPage />}
/>

<Route
path="/register"
element={<FormularioPage />}
/>

<Route
path="/profile"
element={<ProfilePage />}
/>

<Route
path="/logout"
element={<LogoutPage />}
/>

<Route
path="/cart"
element={<CartPage />}
/>

<Route
path="/pizza/p001"
element={<Pizza />}
/>

<Route
path="*"
element={<NotFoundPage />}
/>

</Routes>
</CartProvider>
</>

    
  )
}

export default App
