
import { useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { Heart, ShoppingBag } from "lucide-react";
import "./Wishlist.css";

const Wishlist = () => {
    const { wishlist, setWishlist } = useContext(CartContext);
    const navigate = useNavigate();

    const removeFromWishlist = (name) => {
        setWishlist(
            wishlist.filter((item) => item.name !== name)
        );
    };

    return (
        <section className="wishlist-page">
            <div className="wishlist-heading">
                <p>YOUR PERSONAL COLLECTION</p>
                <h1>My Wishlist</h1>
                <span>Your favourite pieces, all in one place.</span>
            </div>

            {wishlist.length === 0 ? (
                <div className="empty-wishlist">
    <Heart size={45} />

    <h2>Your Wishlist is Empty</h2>

    <p>
        Save your favourite jewellery to see them here.
    </p>

    <button
        onClick={() => navigate("/shop")}
    >
        CONTINUE SHOPPING
    </button>
</div>
            ) : (
                <div className="wishlist-grid">
                    {wishlist.map((item) => (
                        <div className="wishlist-card" key={item.name}>
                            <Link
                                to={`/product/${encodeURIComponent(item.id || item.name)}`}
                                className="wishlist-image-link"
                            >
                            
                            <div className="wishlist-image">
                                <img src={item.image} alt={item.name} />
                            </div>
                            </Link>
                            <div className="wishlist-details">
                                <p>{item.category}</p>
                                 <Link
                                    to={`/product/${encodeURIComponent(item.id || item.name)}`}
                                    className="wishlist-name-link"
                                >
                                <h3>{item.name}</h3>
                                </Link>
                                <h4>{item.price}</h4>

                                <button
                                    onClick={() => removeFromWishlist(item.name)}
                                >
                                    REMOVE
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
};

export default Wishlist;
