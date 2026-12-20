import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./OrderConfirmation.css";
import { useNavigate } from "react-router-dom";

const OrderConfirmation = () => {
  const { order } = useContext(CartContext);
  const navigate = useNavigate();

  if (!order) {
    return (
      <section className="order-confirmation">
        <h2>No Order Found</h2>
      </section>
    );
  }

  return (
    <section className="order-confirmation">
      <h1>Thank You For Your Order!</h1>

      <p>Your order has been placed successfully.</p>

      <div className="order-details">
        <h2>Order Details</h2>

        <p>Order ID: {order.orderId}</p>
        <p>Customer: {order.customerName}</p>
        <p>Email: {order.email}</p>
        <p>Phone: {order.phone}</p>
        <p>Address: {order.address}, {order.city}</p>
        <p>PIN Code: {order.pinCode}</p>

        <h3>Ordered Products</h3>

        {order.products.map((item, index) => (
          <div className="confirmed-product" key={index}>
            <span>{item.name} × {item.quantity}</span>
            <span>{(
              Number(item.price.replace(/[₹,]/g, "")) *
              item.quantity
            ).toLocaleString("en-IN")}</span>
          </div>
        ))}

        <h2>Total: ₹{order.totalAmount.toLocaleString("en-IN")}</h2>
      </div>
      <button className="continue-shopping-btn" onClick={()=> navigate("/")}> CONTINUE SHOPPING</button>
    </section>
  );
};

export default OrderConfirmation;