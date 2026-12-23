import React, { useState, useEffect } from 'react';
import './Login.css';

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [user, setUser] = useState("");

    useEffect(() => {
        const savedUser = localStorage.getItem("user");
        if (savedUser) {
            setUser(savedUser);
        }
    }, []);

    const handleLogin = (e) => {
        e.preventDefault();
        localStorage.setItem("user", email);
        setUser(email);
        alert("Login Successful!");
    };

    const handleLogout = () => {
        localStorage.removeItem("user");
        setUser("");
        alert("Logged Out!");
    };

    return (
        <div className="login-page">
            {user ? (
                <div className="login-box">
                    <h2>Welcome, {user}!</h2>
                    <button onClick={handleLogout}>Logout</button>
                </div>
            ) : (
                <form className="login-box" onSubmit={handleLogin}>
                    <h2>Login</h2>
                    <input
                        type="email"
                        placeholder="Enter Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit">Login</button>
                </form>
            )}
        </div>
    );
};

export default Login;