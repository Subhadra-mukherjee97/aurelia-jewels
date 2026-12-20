import "./FeatureCollections.css"
import React from 'react'

const collections = [
    {
        title: "Gold Earrings",
        subtitle: "Elegance in Every Detail",
        image: "https://simpleanddainty.com/cdn/shop/files/Mini6428_1400x.png?v=1728512908",
    },
    {
        title: "Gold Necklaces",
        subtitle: "Timeless Beauty",
      image: "https://www.shyamsundarco.com/images/online_jewellery/lightweight/lwnecklace/27/cr.jpg?v=mxj5chmy",
    },
    {
        title: "Elegant Rings",
        subtitle: "Made for Special Moments",
        image: "https://jewelryrich.com/cdn/shop/files/18k-gold-round-diamond-pave-engagement-ring.jpg?v=1779114503",
    }

];
const FeatureCollection = () => {
    return (
        <section className="collections" id="collections">
            <div className="collections-heading">
                <p>EXPLORE OUR WORLD</p>
                <h2>Featured Collections</h2>
                <span>
                    Discover jewellery that tells your story.
                </span>
            </div>
            <div className="collection-grid">
                {collections.map((item,index)=>(
                    <div className="collection-card" key={index}>
                        <img src={item.image} alt={item.title}/>
                        <div className="collection-info">
                            <h3>{item.title}</h3>
                            <p>{item.subtitle}</p>
                            <button> EXPLORE COLLECTION </button>
                        </div>
                        </div>
                ))}
            </div>
        </section>
    );
};
export default FeatureCollection;