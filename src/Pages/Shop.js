import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Shop.css';

const Shop = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:5000/products")
            .then((res) => {
                 console.log("API Response:", res.data);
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

    const addToLike = (item) => {
        const oldLike = JSON.parse(localStorage.getItem("like")) || [];
        oldLike.push(item);
        localStorage.setItem("like", JSON.stringify(oldLike));
        alert("Added to Like!");
    };

    return (
        <div className="shop-container">
            <h2 className='mm'>All Products</h2>
            <div className="product-grid">
                {products.map((item) => (
                    <div className="product-card" key={item._id}>
                        <img src={item.image} alt={item.name} />
                        <h3>{item.name}</h3>
                        <p className="cat-text">{item.category}</p>
                        <div className="price-row">
                            <span className="discount">₹{item.discountedPrice}</span>
                            <span className="original">₹{item.price}</span>
                            <span className="offer">{item.offerPercentage}% OFF</span>
                        </div>
                        <p className="rating">⭐ {item.ratings} ({item.ratingUsers})</p>
                        <button onClick={() => addToCart(item)} style={{ backgroundColor: 'GRAY', color: 'black' }}>
                            🛒Add to Cart
                        </button>
                        <button onClick={() => addToLike(item)} style={{backgroundColor: 'pink', marginLeft: '10px', cursor: 'pointer',width:'100px',paddingRight:'10px' }}>
                            ❤️ Like
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Shop;