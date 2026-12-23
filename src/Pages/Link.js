import React, { useState, useEffect } from 'react';
import './Link.css';

const Link = () => {
    const [likeItems, setLikeItems] = useState([]);

    useEffect(() => {
        const items = JSON.parse(localStorage.getItem("like")) || [];
        setLikeItems(items);
    }, []);

    const removeItem = (index) => {
        const updated = likeItems.filter((item, i) => i !== index);
        setLikeItems(updated);
        localStorage.setItem("like", JSON.stringify(updated));
    };

    const moveToCart = (item) => {
        const oldCart = JSON.parse(localStorage.getItem("cart")) || [];
        oldCart.push(item);
        localStorage.setItem("cart", JSON.stringify(oldCart));
        alert("Added to Cart!");
    };

    return (
        <div className="like-page">
            <h2>Liked Products</h2>

            {likeItems.length === 0 ? (
                <p>No liked items</p>
            ) : (
                <div className="like-grid">
                    {likeItems.map((item, index) => (
                        <div className="like-card" key={index}>
                            <img src={item.image} alt={item.name} />
                            <h3>{item.name}</h3>
                            <p>₹{item.discountedPrice}</p>
                            <button className="cart-btn" onClick={() => moveToCart(item)}>Add to Cart</button>
                            <button className="del-btn" onClick={() => removeItem(index)}>Remove</button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Link;