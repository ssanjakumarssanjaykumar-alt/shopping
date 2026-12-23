import React from 'react';
import './Header.css'
import {FiSearch,FiShoppingBag,FiUser,FiHeart} from 'react-icons/fi';
import  {Link} from 'react-router-dom'; 

const Header=()=>{
    return (
        <>
            <div className='scroll-container'/>
            <div className="marquee-content">
            <marquee>Free shipping. Easy Exchange Available. 200/- Advance Required For Confirmation</marquee>
            </div>
            <div className='header-container'>
                <div>
                    <img height="80px" src="https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg" alt="Shopping Zone Logo" />
                </div>
                <div>
                    <div className='menu'>
                        <Link to="/">HOME</Link>
                        <Link to="/shop">SHOP</Link>
                        <Link to="/category">CATEGORY</Link>
                        <Link to="/AddProduct">AddProduct</Link>
                    </div>
                    <div className="icons">
                        
                        <Link style={{color:"white",textDecoration:"none",fontSize:"17px",fontWeight:900}} to='/add-product'></Link>
                    </div>
                </div>
                <div>
                    <Link to="/search" style={{color:"white"}}><FiSearch/></Link>
                    <FiUser/>
                    <Link to="/like" style={{color:"white"}}><FiHeart/></Link>
                    <Link to="/cart" style={{color:"white"}}><FiShoppingBag/></Link>    
                    <Link to="/login" style={{color:"white"}}><FiUser/></Link>
                </div>
            </div>
        </>
    )
}

export default Header;