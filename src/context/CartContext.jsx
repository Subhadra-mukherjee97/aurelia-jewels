import { createContext, useState, useEffect } from "react";
export const CartContext = createContext();
export const CartProvider = ({children}) => {const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
});
    const [order, setOrder] = useState(null);
    const[wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem("wishlist");
    return savedWishlist ? JSON.parse(savedWishlist) : [];
});
// Save Cart
useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
}, [cart]);

// Save Wishlist
useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
}, [wishlist]);
    return (
        <CartContext.Provider value={{ cart, setCart, order, setOrder, wishlist, setWishlist}}>
            {children}
        </CartContext.Provider>
    );
};