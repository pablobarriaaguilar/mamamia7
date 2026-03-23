import React, { useContext } from 'react'; 
import { CartContext } from '../context/CartContext';

const CardPizza = ({ id, name, price, ingredients, img, descripcion }) => { 
  const { agregarAlCarrito } = useContext(CartContext);

  return (
    <div className="card">
      <img src={img} className="card-img-top" alt={name} />
      <div className="card-body"> 
        <h5 className="card-title text-capitalize">{name}</h5>
        <hr />
        <p className="card-text">Ingredientes:</p>
        <ul>
          {ingredients.map((ingrediente) => (
            <li key={ingrediente}>🍕 {ingrediente}</li>
          ))}
        </ul>
        <p className="card-text">Descripción: {descripcion}</p>
        <hr />
        <h4>Precio: ${price.toLocaleString('es-CL')}</h4>
        <div className="d-flex justify-content-around">
          <button className="btn btn-outline-dark">Ver más 👀</button>
          
       
          <button 
            className="btn btn-dark" 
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