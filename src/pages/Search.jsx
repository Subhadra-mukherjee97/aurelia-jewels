

import { useState } from "react";
import { Search as SearchIcon, X } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import "./Search.css";
import products from "../data/products";


const Search = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const filteredProducts = products.filter((product) =>
  product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
  product.category.toLowerCase().includes(searchTerm.toLowerCase())
);

  return (
    <section className="search-page">
      <div className="search-container">
        <div className="search-input-box">
          <SearchIcon size={21} />

          <input
            type="text"
            placeholder="Search Jewellery..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <button
            className="search-close-btn"
            onClick={() => navigate("/")}
          >
            <X size={22} />
          </button>
        </div>

        
<div className="search-results">
  <h2>Search Results</h2>

  {searchTerm.trim() === "" ? (
    <p>Discover your favourite jewellery</p>
  ) : filteredProducts.length > 0 ? (
    <div className="search-product-grid">
      {filteredProducts.map((product, index) => (
        <div className="search-product-card" key={index}>
          <div className="search-product-image">
           <Link to={`/product/${encodeURIComponent(product.name)}`}>
        <img src={product.image} alt={product.name} />
    </Link>
          </div>

          <div className="search-product-details">
            <p>{product.category}</p>
            <h3>
               <Link to={`/product/${encodeURIComponent(product.name)}`}>
               {product.name}
               </Link>
            </h3>
            <span>{product.rating}</span>
            <h4>{product.price}</h4>
          </div>
        </div>
      ))}
    </div>
  ) : (
    <p className="no-products">No Products Found</p>
  )}
</div>

      </div>
    </section>
  );
};

export default Search;
