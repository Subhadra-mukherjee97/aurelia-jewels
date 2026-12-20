
import { useState } from "react";
import { Link } from "react-router-dom";
import products from "../data/products";
import "./Shop.css";

const Shop = () => {
    const [activeCategory, setActiveCategory] = useState("All Products");
    const [sortOption, setSortOption] = useState("featured");
    
    const categories = [
        "All Products",
        "Earrings",
        "Necklaces",
        "Rings"
    ];

    const filteredProducts =
        activeCategory === "All Products"
            ? products
            : products.filter(
                (product) =>
                    product.category.toLowerCase() ===
                    activeCategory.toLowerCase()
            );
            const sortedProducts = [...filteredProducts].sort((a, b) => {
    const priceA = Number(a.price.replace(/[₹,]/g, ""));
    const priceB = Number(b.price.replace(/[₹,]/g, ""));

    if (sortOption === "low-high") {
        return priceA - priceB;
    }

    if (sortOption === "high-low") {
        return priceB - priceA;
    }

    return 0;
});

    return (
        <section className="shop-page">

            <div className="shop-header">
                <p>DISCOVER AURÉLIA</p>
                <h1>Our Collection</h1>
                <span>
                    Discover timeless jewellery crafted for elegance.
                </span>
            </div>

            <div className="shop-categories">
                {categories.map((category) => (
                    <button
                        key={category}
                        className={
                            activeCategory === category
                                ? "active-category"
                                : ""
                        }
                        onClick={() => setActiveCategory(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="shop-result-count">
                <p>{filteredProducts.length} Products</p>
            </div>

                <div className="shop-toolbar">
    <p>{sortedProducts.length} Products</p>

    <select
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
    >
        <option value="featured">Featured</option>
        <option value="low-high">Price: Low to High</option>
        <option value="high-low">Price: High to Low</option>
    </select>
</div>
            {filteredProducts.length > 0 ? (
                <div className="shop-product-grid">
                    {sortedProducts.map((product) => (
                        <Link
                            to={`/product/${encodeURIComponent(product.name)}`}
                            className="shop-product-card"
                            key={product.name}
                        >
                            <div className="shop-product-image">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                />
                            </div>

                            <div className="shop-product-info">
                                <p>{product.category}</p>
                                <h3>{product.name}</h3>
                                <span>{product.price}</span>
                            </div>
                        </Link>
                    ))}
                </div>
            ) : (
                <p className="shop-empty">
                    No products found in this category.
                </p>
            )}

        </section>
    );
};

export default Shop;
