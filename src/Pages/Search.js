import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Search.css';

const Search = () => {
    const [products, setProducts] = useState([]);
    const [searchText, setSearchText] = useState("");

    useEffect(() => {
        axios.get("http://localhost:5000/products")
            .then((res) => {
                setProducts(res.data);
            })
            .catch((err) => {
                console.log(err);
            });
    }, []);

    const addToCart = (item) => {
        const oldCart = JSON.parse(localStorage.getItem("cart")) || [];
        oldCart.push(item);
        localStorage.setItem("cart", JSON.stringify(oldCart));
        alert("Added to Cart!");
    };

    const filtered = products.filter((item) =>
        item.name.toLowerCase().includes(searchText.toLowerCase())
    );

    return (
        <div className="search-page">
            <h2>Search Products</h2>

            <input
                type="text"
                className="search-input"
                placeholder="Search here..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
            />

            <div className="search-grid">
                {filtered.map((item) => (
                    <div className="search-card" key={item._id}>
                        <img src={item.image} alt={item.name} />
                        <h3>{item.name}</h3>
                        <p>{item.category}</p>
                        <p>₹{item.discountedPrice}</p>
                        <button onClick={() => addToCart(item)}>Add to Cart</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Search;