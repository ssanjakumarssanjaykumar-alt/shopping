import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Category.css';

const Category = () => {
    const [products, setProducts] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("All");

    useEffect(() => {
        axios.get("http://localhost:5000/products")
            .then((res) => {
                setProducts(res.data)})
            .catch((err) => {console.log(err);});
    }, []);

    const addToCart = (item) => {
        const oldCart = JSON.parse(localStorage.getItem("cart")) || [];
        oldCart.push(item);
        localStorage.setItem("cart", JSON.stringify(oldCart));
        alert("Added to Cart!");
    };

    const categories = ["All", ...new Set(products.map((item) => item.category))];

    const filteredProducts = selectedCategory === "All"
        ? products
        : products.filter((item) => item.category === selectedCategory);

    return (
        <div className="category-container">
            <h2>Shop by Category</h2>

            <div className="category-buttons">
                {categories.map((item, i) => (
                    <button
                        key={i}
                        className={selectedCategory === item ? "active-btn" : ""}
                        onClick={() => setSelectedCategory(item)}
                    >
                        {item}
                    </button>
                ))}
            </div>

            <div className="product-grid">
                {filteredProducts.map((item, i) => (
                    <div className="product-card" key={i}>
                        <img src={item.image} alt={item.name} />
                        <h3>{item.name}</h3>
                        <p className="cat-text">{item.category}</p>

                        <div className="price-row">
                            <span className="discount">₹{item.discountedPrice}</span>
                            <span className="original">₹{item.price}</span>
                            <span className="offer">{item.offerPercentage}% OFF</span>
                        </div>

                        <button onClick={() => addToCart(item)} className='nn'>Add to Cart</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Category;