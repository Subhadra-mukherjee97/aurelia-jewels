
import { useContext, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { CartContext } from "../context/CartContext";
import products from "../data/products";
import "./ProductDetails.css";

const ProductDetails = () => {
    const { id } = useParams();
    const [quantity, setQuantity] = useState(1);

    const { cart, setCart, wishlist, setWishlist } =
        useContext(CartContext);

    const product = products.find(
        (item) => item.name === id
    );

    if (!product) {
        return <h2>Product Not Found</h2>;
    }

    const relatedProducts = products.filter(
        (item) =>
            item.category === product.category &&
            item.name !== product.name
    );

    const addToCart = () => {
        const existingProduct = cart.find(
            (item) => item.name === product.name
        );

        if (existingProduct) {
            setCart(
                cart.map((item) =>
                    item.name === product.name
                        ? {
                            ...item,
                            quantity: item.quantity + quantity
                        }
                        : item
                )
            );
        } else {
            setCart([
                ...cart,
                { ...product, quantity: quantity }
            ]);
        }
    };

    const toggleWishlist = () => {
        const alreadySaved = wishlist.some(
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

    const isWishlisted = wishlist.some(
        (item) => item.name === product.name
    );

    return (
        <>
            <section className="product-details-page">
                <div className="details-image">
                    <img src={product.image} alt={product.name} />
                </div>

                <div className="details-info">
                    <p className="details-category">
                        {product.category}
                    </p>

                    <h1>{product.name}</h1>
                    <p className="product-description">
                     {product.description}
                    </p>

                    <p className="details-rating">
                        {product.rating}
                    </p>

                    <h2>{product.price}</h2>
                    {product.stock !== undefined && (
                     <div className="product-stock">
                    {product.stock > 0 ? (
                    <p className="in-stock">
                    <span>●</span> In Stock ({product.stock} available)
                    </p>
                    ) : (
                    <p className="out-of-stock">
                    Out of Stock
            </p>
        )}
    </div>
)}
                    

                    <div className="details-quantity">
                        <span>QUANTITY</span>

                        <div className="quantity-control">
                            <button
                                onClick={() =>
                                    setQuantity((prev) =>
                                        Math.max(1, prev - 1)
                                    )
                                }
                            >
                                -
                            </button>

                            <span>{quantity}</span>

                            <button
                                onClick={() =>
                                    setQuantity((prev) => prev + 1)
                                }
                            >
                                +
                            </button>
                        </div>
                    </div>

                    <div className="details-actions">
                        <button
                            className="details-cart-btn"
                            onClick={addToCart}
                        >
                            ADD TO CART
                        </button>

                        <button
                            className="details-wishlist-btn"
                            onClick={toggleWishlist}
                        >
                            <Heart
                                size={21}
                                color="#d6b66c"
                                fill={isWishlisted ? "#d6b66c" : "none"}
                            />
                        </button>
                    </div>
                </div>
            </section>

            {relatedProducts.length > 0 && (
                <section className="related-products">
                    <div className="related-heading">
                        <p>YOU MAY ALSO LIKE</p>
                        <h2>Related Products</h2>
                    </div>

                    <div className="related-product-grid">
                        {relatedProducts.map((item) => (
                            <Link
                                to={`/product/${encodeURIComponent(item.name)}`}
                                className="related-product-card"
                                key={item.name}
                            >
                                <div className="related-product-image">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                    />
                                </div>

                                <div className="related-product-info">
                                    <p>{item.category}</p>
                                    <h3>{item.name}</h3>
                                    <span>{item.price}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}
        </>
    );
};

export default ProductDetails;