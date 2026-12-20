import {Link, useNavigate} from "react-router-dom";
import { Search, Heart, ShoppingBag } from "lucide-react";
import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./navbar.css";

const Navbar = () => {
  const { cart } = useContext(CartContext);
  const cartCount = cart.reduce(
    (total,item) => total + item.quantity,
    0
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();
  return (
    <nav className="navbar">
      <div className="logo">
       <span className="logo-diamond">◇</span>
        AURÉLIA
      </div>

      <ul className="nav-links">
        
        <li>Shop</li>
        <li>About</li>
        <li>Pages +</li>
        <li><button className="search-icon-btn" onClick={()=> navigate("/search")}>
          <Search size={20}/>
        </button></li>
        <li>
          <Link to="/cart" className="cart-link"><ShoppingBag size={20}/><span className="cart-count">{cartCount}</span></Link></li>
          <li>
  <Link to="/wishlist" className="wishlist-link">
    <Heart size={20} />
  </Link>
</li>
        <li>Contact</li>
      </ul>
      {searchOpen && (
  <div className="search-box">
    <input
      type="text"
      placeholder="Search jewellery..."
    />
    <button onClick={() => setSearchOpen(false)}>
      Close
    </button>
  </div>
)}
    </nav>
  );
};

export default Navbar;