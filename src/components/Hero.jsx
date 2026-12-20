
import "./Hero.css";
import heroBanner from "../assets/aurelia-pearl-hero.png";
const Hero = () => {
    return (
        <section className="luxury-hero">
            <img src={heroBanner} alt="AURELIA PEARL luxury Jewellery Collection"
            className="hero-banner"/>
            <a href="#collections" className="hero-banner-button" aria-label="Discover Collection"></a>
            <button
    className="hero-banner-button"
    aria-label="Discover Collection"
    onClick={() => {
        document.getElementById("collections")?.scrollIntoView({
            behavior: "smooth"
        });
    }}
/>
        </section>
    );
};
export default Hero;