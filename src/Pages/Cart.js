import React, { useState, useEffect } from 'react';
import './Cart.css';

const Cart = () => {
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        const items = JSON.parse(localStorage.getItem("cart")) || [];
        setCartItems(items);
    }, []);

    const removeItem = (index) => {
        const updated = cartItems.filter((item, i) => i !== index);
        setCartItems(updated);
        localStorage.setItem("cart", JSON.stringify(updated));
    };

    const placeOrder = () => {
        alert("Order Placed Successfully!");
        setCartItems([]);
        localStorage.removeItem("cart");
    };

    let total = 0;
    for (let i = 0; i < cartItems.length; i++) {
        total = total + cartItems[i].discountedPrice;
    }

    return (
        <div className="cart-container">
            <h2>My Cart</h2>

            {cartItems.length === 0 ? (
                <p>Cart is empty</p>
            ) : (
                <div>
                    {cartItems.map((item, index) => (
                        <div className="cart-card" key={index}>
                            <img src={item.image} alt={item.name} />
                            <h3>{item.name}</h3>
                            <p>₹{item.discountedPrice}</p>
                            <button onClick={() => removeItem(index)}>Remove</button>
                        </div>
                    ))}

                    <div className="cart-total">
                        <h3>Total Amount: ₹{total}</h3>
                        <button className="order-btn" onClick={placeOrder}>Place Order</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;