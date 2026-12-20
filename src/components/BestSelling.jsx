import "./BestSelling.css";
import { useContext } from "react";
import {CartContext} from "../context/CartContext";
import products from "../data/products";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

const BestSelling = () => {
    const { cart, setCart, wishlist, setWishlist } = useContext(CartContext);
    const addToCart = (product) => {
        const existingProduct = cart.find(
            (item)=> item.name === product.name
        );
        if (existingProduct) {
            setCart (
                cart.map((item)=>
                item.name === product.name
            ? {...item,quantity: item.quantity+1}
            :item
        )
            );
        }else {
            setCart([
                ...cart,
                { ...product, quantity:1 }
            ]);
        }
    };
    const toggleWishlist = (product) => {
    const alreadySaved = wishlist.find(
        (item) => item.name === product.name
    );

    if (alreadySaved) {
        setWishlist(
            wishlist.filter(
                (item) => item.name !== product.name
            )
        );
    } else {
        setWishlist([...wishlist, product]);
    }
};
    return (
        <section className="best-selling">
            <div className="best-selling-heading">
        <p>OUR MOST LOVED PIECES</p>
        <h2>Best Selling Jewellery</h2>
        <span>
            Discover the pieces everyone is falling in love with.
        </span>
        </div>
        <div className="product-grid">
            {products.map((item,index) =>(
                <div className="product-card" key={index}>
                    
<div className="product-image">
   <Link to={`/product/${encodeURIComponent(item.name)}`}>
    <img src={item.image} alt={item.name} />
</Link>

    <button
        className="wishlist-btn"
        onClick={() => toggleWishlist(item)}
    >
        <Heart
            size={20}
            fill={
                wishlist.some(
                    (product) => product.name === item.name
                )
                ? "#d6b66c"
                : "none"
            }
            color="#d6b66c"
        />
    </button>

    <span className="product-badge">BESTSELLER</span>
</div>

                        <div className="product-details">
                            <p className="product-category">
                                {item.category}
                            </p>
                            <h3><Link to={`/product/${encodeURIComponent(item.name)}`}>
                            {item.name}
                            </Link></h3>
                            <div className="product-rating">
                                {item.rating}
                            </div>
                            <p className="product-price">
                                {item.price}
                            </p>
                            <button className="add-cart-btn" onClick={()=> addToCart(item)}>
                                ADD TO CART
                            </button>
                            </div>
                            </div>
            )) }
</div>
</section>  
    );
};
export default BestSelling;