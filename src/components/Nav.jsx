import React, { useContext } from 'react';
import { Link } from 'react-router-dom'; 
import { CartContext } from '../context/CartContext';
import { UserContext } from '../context/UserContext'; 
const Nav = () => {
  const { total } = useContext(CartContext);
  

  const { token, logout } = useContext(UserContext);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">Pizzería Mamma Mia!</Link>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarText"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarText">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link to="/" className='nav-link border border-secondary rounded me-2'>
                🍕 Home
              </Link>
            </li>

           
            {token ? (
              <>
                <li className="nav-item">
                  <Link to="/profile" className='nav-link border border-secondary rounded me-2'>
                    🔓 Profile
                  </Link>
                </li>
                <li className="nav-item">
                {token && (
  <button 
    onClick={logout} 
    className="nav-link btn btn-link"
  >
    🔒 Logout
  </button>
)}
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link to="/login" className='nav-link border border-secondary rounded me-2'>
                    🔐 Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/register" className='nav-link border border-secondary rounded'>
                    🔐 Register
                  </Link>
                </li>
              </>
            )}
          </ul>

          <span className="navbar-nav">
            <li className="nav-item">
              <Link to="/cart" className='nav-link border border-info rounded text-info'>
                🛒 Total: ${total.toLocaleString('es-CL')}
              </Link>
            </li>
          </span>
        </div>
      </div>
    </nav>
  );
};

export default Nav;