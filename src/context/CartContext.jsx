import { createContext, useState } from "react";


export const CartContext = createContext();

const CartProvider = ({ children }) => {

    const [cart, setCart] = useState([]);
    const total = cart.reduce((acc, p) => acc + (p.price * p.count), 0);

    const disminuirCantidad = (id) => {
        setCart(prevCart =>
            prevCart
                .map((p) => (p.id === id ? { ...p, count: p.count - 1 } : p))
                .filter((p) => p.count > 0)
        );
    };

    const agregarAlCarrito = (pizza) => {
        const existe = cart.find((item) => item.id === pizza.id);

        if (existe) {

            const nuevoCarrito = cart.map((item) =>
                item.id === pizza.id ? { ...item, count: item.count + 1 } : item
            );
            setCart(nuevoCarrito);
        } else {

            setCart([...cart, { ...pizza, count: 1 }]);
        }
    };


    return (
        <CartContext.Provider value={{ cart, setCart, total, agregarAlCarrito, disminuirCantidad }}>

            {children}

        </CartContext.Provider>

    );
};
export default CartProvider;