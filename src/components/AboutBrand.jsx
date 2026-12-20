import "./AboutBrand.css";
import { ArrowRight } from "lucide-react";

const AboutBrand = () => {
    return (
        <section className="about-brand">
            <div className="about-brand-image"><img src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=1000"
          alt="Luxury gold jewellery"/>
          </div>
          <div className="about-brand-content">
            <p className="about-tag">
                THE ART OF FINE JEWELLERY
            </p>
            <h2>
                More Than Jewellery,
                <span>A Legacy of Elegance.</span>
            </h2>
            <p className="about-description">
          At AURÉLIA JEWELS, we believe every piece of jewellery
          tells a beautiful story. Our collections bring together
          timeless craftsmanship, elegant designs and the beauty
          of precious details.
        </p>

        <p className="about-description">
          From everyday elegance to unforgettable celebrations,
          discover jewellery that makes every moment special.
        </p>
        <button className="about-btn">
            DISCOVER OUR STORY
            <ArrowRight size={17} />
        </button>
        <div className="about-signature">
            AURELIA JEWELS
        </div>
          </div>
        </section>
    );

};
export default AboutBrand;