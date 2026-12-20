import "./Footer.css";
import {

    Mail,
    MapPin,
    Phone,
    ArrowRight,
} from "lucide-react";

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-main">
                <div className="footer-brand">
                    <h2>Aurelia<span>JEWELS</span></h2>
                    <p>
                        Discover the beauty of fine jewellery.
            Crafted with elegance, designed to celebrate
            every beautiful moment.
                    </p>
                    <div className="footer-socials">
                        <a href="#" >Instagram</a>
                        <a href="#" >Facebook</a>
                        <a href="#" >Youtube</a>
                    </div>
                </div>
            <div className="footer-links">
                <h3>QUICK LINKS</h3>
                <a href="#">Home</a>
                <a href="#">Shop</a>
                <a href="#">Collections</a>
                <a href="#">About Us</a>
                <a href="#">Contact</a>
            </div>
            <div className="footer-links">
                <h3>CUSTOMER CARE</h3>
                <a href="#">My Account</a>
                <a href="#">My Orders</a>
                <a href="#">Shipping Policy</a>
                <a href="#">Return & Exchange</a>
                <a href="#">Privacy Policy</a>
            </div>
            <div className="footer-contact">
                <h3>GET IN TOUCH</h3>
                <p><MapPin size={17}/>India</p>
                <p><Phone size={17}/><a href="tel:+919876543210">+91 98765 43210</a></p>
                <p><Mail size={17}/><a href="mailto:support@aureliajewels.com"> support@aureliajewels.com</a></p>
            </div>
            </div>
            <div className="newsletter">
                <div>
                    <h3>Join Our World of Elegance</h3>
                    <p>Subscribe to receive updates and exclusive offers.</p>
                </div>
               <div className="newsletter-form">
    <input type="email" placeholder="Enter your email address"/>
    <button>
        SUBSCRIBE <ArrowRight size={16}/>
    </button>
</div> 
            </div>
            <div className="footer-bottom">
                <p> @ 2026 AURELIA JEWELS. ALL Rights Reserved.</p>
            </div>
        </footer>
    );
};
export default Footer












