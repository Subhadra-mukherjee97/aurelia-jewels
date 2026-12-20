import { useContext } from "react";
import { CartContext} from "../context/CartContext";
import "./Checkout.css";
import {useNavigate} from "react-router-dom";

const Checkout = () => {
    const {cart, setCart, setOrder} = useContext(CartContext);
    const navigate = useNavigate();
    if (cart.length === 0){
      return(
        <section className="checkout-page">
          <h1>Your Cart is Empty</h1>
          <button className="place-order-btn" onClick={() => navigate("/cart")}>
            GO TO CART
          </button>
        </section>
      );
    }
  const handlePlaceOrder = (e) => {
  e.preventDefault();

  const totalPrice = cart.reduce((total, item) => {
    const price = Number(item.price.replace(/[₹,]/g, ""));
    return total + price * item.quantity;
  }, 0);

  const newOrder = {
    orderId: "AUR" + Date.now(),
    customerName: e.target.elements[0].value,
    email: e.target.elements[1].value,
    phone: e.target.elements[2].value,
    address: e.target.elements[3].value,
    city: e.target.elements[4].value,
    pinCode: e.target.elements[5].value,
    products: cart,
    totalAmount: totalPrice,
  };

  setOrder(newOrder);
  setCart([]);
navigate("/order-confirmation");
};
    return (
        <section className="checkout-page">
            <h1>Complete Your Order</h1>
            <div className="checkout-container">
                <div className="customer-details">
                    <h2>Customer Information</h2>
                    <form className="checkout-form" onSubmit={handlePlaceOrder}>
                        <div className="form-group">
                            <label>Full Name</label>
                            <input type="text" placeholder="Enter your full name" required/>
                        </div>
                        <div className="form-group">
                            <label>Email Address</label>
                            <input type="email" placeholder="Enter your email" required/>
                        </div>
                        <div className="form-group">
                            <label>Phone Number</label>
                            <input type="tel" placeholder="Enter 10 digit phone number"
                            pattern="[0-9]{10}"
                            maxLength="10"
                            title="Please enter a valid 10 digit phonr number" required />
                        </div>
                         <div className="form-group">
                            <label>Shipping Address</label>
                            <textarea placeholder="Enter your full address" required></textarea>
                        </div>
                        <div className="form-group">
                            <label>City</label>
                            <input type="text" placeholder="Enter your city" required/>
                        </div>
                         <div className="form-group">
                        <label>PIN Code</label>
                        <input type="text" placeholder="Enter 6 digit PIN code" pattern="[0-9]{6}" maxLength="6" title="Please enter a valid 6 digit PIN code" required />
                        </div>
                        <button type="submit" className="place-order-btn">
                            PLACE ORDER
                        </button>
                    </form>
                </div>
                <div className="order-summary">
                    <h2>Order Summary</h2>
                    {cart.length === 0 ? (
    <p className="empty-order">Your cart is empty.</p>
  ) : (
    <>
      {cart.map((item, index) => (
        <div className="summary-item" key={index}>
          <div>
            <h3>{item.name}</h3>
            <p>Quantity: {item.quantity}</p>
          </div>

          <span>
            ₹{(
              Number(item.price.replace(/[₹,]/g, "")) *
              item.quantity
            ).toLocaleString("en-IN")}
          </span>
        </div>
      ))}

      <div className="summary-total">
        <h3>Total Amount</h3>
        <h3>
          ₹{cart.reduce((total, item) => {
            const price = Number(item.price.replace(/[₹,]/g, ""));
            return total + price * item.quantity;
          }, 0).toLocaleString("en-IN")}
        </h3>
      </div>
    </>
  )}

                </div>
            </div>
        </section>
    );
};
export default Checkout;