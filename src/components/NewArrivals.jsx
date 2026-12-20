
import "./NewArrivals.css";

const newProducts = [
  {
    name: "Golden Pearl Earrings",
    category: "01 — JUST ARRIVED",
    description: "A touch of timeless elegance, crafted for unforgettable moments.",
    price: "₹14,500",
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800",
  },
  {
    name: "Elegant Gold Pendant",
    category: "02 — NEW DESIGN",
    description: "Delicate beauty with a golden touch.",
    price: "₹19,900",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800",
  },
  {
    name: "Classic Diamond Ring",
    category: "03 — EXCLUSIVE",
    description: "A brilliant statement of everlasting love.",
    price: "₹22,500",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800",
  },
];

const NewArrivals = () => {
  const featuredProduct = newProducts[0];
  const sideProducts = newProducts.slice(1);

  return (
    <section className="new-arrivals">

      <div className="new-arrivals-heading">
        <p>THE LATEST FROM AURÉLIA</p>
        <h2>The New Edit</h2>
        <span>Discover the art of something new.</span>
      </div>

      <div className="editorial-layout">

        {/* Featured Product */}

        <div className="featured-arrival">
          <div className="featured-arrival-image">
            <img
              src={featuredProduct.image}
              alt={featuredProduct.name}
            />
            <span className="editorial-label">
              {featuredProduct.category}
            </span>
          </div>

          <div className="featured-arrival-info">
            <p>{featuredProduct.description}</p>
            <h3>{featuredProduct.name}</h3>
            <h4>{featuredProduct.price}</h4>
            <button>DISCOVER PIECE ↗</button>
          </div>
        </div>

        {/* Two Side Products */}

        <div className="side-arrivals">
          {sideProducts.map((item, index) => (
            <div className="side-arrival-card" key={item.name}>

              <div className="side-arrival-image">
                <img src={item.image} alt={item.name} />
              </div>

              <div className="side-arrival-info">
                <p className="side-arrival-category">
                  {item.category}
                </p>

                <h3>{item.name}</h3>

                <p className="side-arrival-description">
                  {item.description}
                </p>

                <h4>{item.price}</h4>

                <button>VIEW PIECE ↗</button>
              </div>

            </div>
          ))}
        </div>

      </div>

      <div className="view-all">
        <button>EXPLORE ALL COLLECTIONS ↗</button>
      </div>

    </section>
  );
};

export default NewArrivals;
