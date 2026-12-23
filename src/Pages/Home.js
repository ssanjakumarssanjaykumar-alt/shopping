import React from 'react';
import {useNavigate} from 'react-router-dom';
import './Home.css';

const Home=()=>{
    const navigate=useNavigate();

    const categories = [
        {name:"Fashion Accessories",image:"https://cdn.cartpe.in/images/category_image_sm/6a2bf0aba0265.png"},
        {name:"Wallet", image:"https://cdn.cartpe.in/images/gallery_md/30455c47-3b47-476b-acca-32f3da83a7c8.webp" },
       // {name:"Women's Shoes", ihmage:"https://cdn.cartpe.in/images/category_image_sm/6a2bdc34209e5.png" },
        {name:"Men's Shoes", image:"	https://cdn.cartpe.in/images/gallery_md/3a26b143-169c-47db-ba85-cd042367d725.webp" },
        {name:"Sunglasses", image:"	https://cdn.cartpe.in/images/category_image_sm/6877d9996e59c.jpeg" },
        {name:"Shorts", image:"	https://cdn.cartpe.in/images/category_image_sm/6a2c026c6a5ec.png"},
        {name:"Jackets", image:"https://cdn.cartpe.in/images/category_image_sm/6a2bd05b9bd64.png"},
        {name:"Hoodies",image:"https://cdn.cartpe.in/images/category_image_sm/6a2bd63834623.png"},
        {name:"Pant",image:"https://cdn.cartpe.in/images/category_image_sm/6a2bd6648d04c.png"},
        {name:"Watch",image:"https://cdn.cartpe.in/images/gallery_md/8aafb8d0-e610-4981-abc0-354cd6b284e0.webp",className:"nn"},
        {name:"Handbag",image:"https://cdn.cartpe.in/images/gallery_md/104f743c-3d61-4c08-b65d-c2147e7e033e.webp"}

    ];

    return (
        <div className="home">
            <h2 className='mm'>Trending Category</h2><br/>
            <div className="category">
                {categories.map((i) => (
                    <div
                        className="category1"
                        key={i.name}
                        onClick={() => navigate("/shop")}
                    >
                        <img src={i.image} alt={i.name} />
                        <p>{i.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;