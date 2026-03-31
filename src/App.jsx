import { useContext } from "react"; // 1. Importar useContext
import { Route, Routes, Navigate } from 'react-router-dom'; // 2. Importar Navigate
import { UserContext } from './context/UserContext';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import Nav from './components/Nav';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';
import FormularioPage from './pages/Formulario';
import ProfilePage from './pages/ProfilePage';
import Pizza from './components/Pizza';
import NotFoundPage from './pages/NotFoundPage';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {

  const { token } = useContext(UserContext);

  return (
    <>
      <Nav />
      <Routes>
      
        <Route path="/" element={<HomePage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/pizza/:id" element={<Pizza />} />

       
        <Route 
          path="/profile" 
          element={token ? <ProfilePage /> : <Navigate to="/login" />} 
        />

        
        <Route 
          path="/login" 
          element={!token ? <LoginPage /> : <Navigate to="/" />} 
        />
        
        <Route 
          path="/register" 
          element={!token ? <FormularioPage /> : <Navigate to="/" />} 
        />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;