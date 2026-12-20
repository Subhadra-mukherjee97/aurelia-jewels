import {BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar";
import Hero from "./components/Hero";
import FeatureCollection from "./components/FeatureCollection";
import BestSelling from "./components/BestSelling";
import NewArrivals from "./components/NewArrivals";
import AboutBrand from "./components/AboutBrand";
import CustomerTestimonials from "./components/CustomerTestimonials";
import Footer from "./components/Footer";
import Cart from "./pages/Cart";
import { CartProvider } from "./context/CartContext";
import Checkout from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";
import Search from "./pages/Search";
import Wishlist from "./pages/Wishlist";
import ProductDetails from "./pages/ProductDetails";
import Shop from "./pages/Shop";
const App = () => {
  return (
    <CartProvider>
      <BrowserRouter>
    <div className="brand">
      <Navbar />
      <Routes>
        <Route path="/" element={<>
      <Hero/>
      <FeatureCollection/>
      <BestSelling/>
      <NewArrivals/>
      <AboutBrand/>
      <CustomerTestimonials/>
      </>
        }
        />
        <Route path="/search" element={<Search/>}/>
        <Route path="/shop" element={<Shop/>}/>
        <Route path="/cart" element={<Cart/>} />
         <Route path="/checkout" element={<Checkout/>}/>
         <Route path="/order-confirmation" element={<OrderConfirmation/>}/>
         <Route path="/wishlist" element={<Wishlist />} />
         <Route path="/product/:id" element={<ProductDetails />}/>
        </Routes>
       
      <Footer/>
    </div>
    </BrowserRouter>
    </CartProvider>
  );
};

export default App;