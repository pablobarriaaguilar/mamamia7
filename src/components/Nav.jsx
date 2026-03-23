import React , { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
const Nav = () => {
  const { total } = useContext(CartContext);
  const token = true;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">Pizzería Mamma Mia!</a>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarText" 
          aria-controls="navbarText" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarText">
        
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link to= "/"
              className='nav-link border border-secondary rounded me-2'>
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
                  <Link to="/logout" className='nav-link border border-secondary rounded'>
                  🔒 Logout
                  </Link>
  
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
              <Link to="/cart" className='nav-link border border-secondary rounded'>
              🛒 Total: ${total}
                  </Link>
              
            </li>
          </span>
        </div>
      </div>
    </nav>
  );
};

export default Nav;