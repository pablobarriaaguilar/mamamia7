import React, { useContext } from 'react'; 
import { Link } from 'react-router-dom'; // 1. Importar Link
import { CartContext } from '../context/CartContext';

const CardPizza = ({ id, name, price, ingredients, img, descripcion }) => { 
  const { agregarAlCarrito } = useContext(CartContext);

  return (
    <div className="card h-100 shadow-sm">
      <img src={img} className="card-img-top" alt={name} />
      <div className="card-body"> 
        <h5 className="card-title text-capitalize">🍕 {name}</h5>
        <hr />
        <p className="card-text fw-bold">Ingredientes:</p>
        <ul className="list-unstyled">
          {ingredients.map((ingrediente) => (
            <li key={ingrediente} style={{ fontSize: '0.9rem' }}>• {ingrediente}</li>
          ))}
        </ul>
        <p className="card-text small text-muted">{descripcion}</p>
        <hr />
        <h4 className="text-center">Precio: ${price.toLocaleString('es-CL')}</h4>
        
        <div className="d-flex justify-content-around mt-3">
          {/* 2. Cambiar botón por Link usando el id dinámico */}
          <Link 
            to={`/pizza/${id}`} 
            className="btn btn-outline-dark btn-sm"
          >
            Ver más 👀
          </Link>
          
          <button 
            className="btn btn-dark btn-sm" 
            onClick={() => agregarAlCarrito({ id, name, price, img })}
          >
            Añadir 🛒
          </button>
        </div>
      </div>
    </div>
  );
}

export default CardPizza;