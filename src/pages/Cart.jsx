import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Cart.css";
import {useNavigate} from "react-router-dom";

const Cart = () => {
    const { cart, setCart } = useContext(CartContext);
    const navigate = useNavigate();
    const updateQuantity = (name, change) => {
        setCart((prevCart) =>
            prevCart.map((item) =>
            item.name === name
    ? {
        ...item,
        quantity: Math.max(1, item.quantity + change),
    }
    :item    
)
);
    };
    const removeItem = (name) => {
        setCart((prevCart) =>
        prevCart.filter((item) => item.name !== name)
    );
    };
    const totalPrice = cart.reduce((total, item) => {
        const price = Number(item.price.replace(/[₹,]/g, ""));
        return total + price * item.quantity;
    }, 0);

    return (
        <section className="cart-page">
            <h1>Shopping Cart</h1>
            <div className="cart-items">
                {cart.length === 0 ? (
    <div className="empty-cart">
        <h2>Your Cart is Empty</h2>

        <p>
            Looks like you haven't added anything to your cart yet.
            Discover something beautiful from our collection.
        </p>

        <button
            className="continue-shopping-btn"
            onClick={() => navigate("/shop")}
        >
            CONTINUE SHOPPING
        </button>
    </div>
) : (
                cart.map((item,index)=>(
                    <div className="cart-item" key={index}>
                        <img src={item.image} alt={item.name}/>
                        <div className="cart-item-info">
                            <h3>{item.name}</h3>
                            <p>{item.price}</p>
                            <div className="cart-quantity">
                                <button onClick={() => updateQuantity(item.name, -1)}>
                                    -
                                </button>
                                <span>{item.quantity}</span>
                                <button onClick={() => updateQuantity(item.name, 1)}>
                                    +
                                </button>
                            </div>
                            <button className="remove-btn" onClick={() => removeItem(item.name)}>
                                REMOVE
                            </button>
                        </div>
                    </div>
                ))
                )}
                </div><div className="cart-total">
                    <h2>Total Price</h2>
                    <h3>₹{totalPrice.toLocaleString("en-IN")}</h3>
                </div>
                <button className="checkout-btn" disabled={cart.length === 0}
                onClick={() => navigate("/checkout")}
                >
                    PROCEED TO CHECKOUT
                </button>
        </section>
    );
};
export default Cart;