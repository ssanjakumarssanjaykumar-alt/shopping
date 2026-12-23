import React, { useState } from 'react';
import axios from 'axios';
import TextField from '@mui/material/TextField';
import './AddProduct.css';

const AddProduct=()=>{
    const [product,setProduct]=useState({
        name:"Leather Wallet",
        category:"Wallet",
        price:"1000",
        discountedPrice:"700",
        offerPercentage:"20",
        ratings:"4",
        ratingUsers:"55",
        image:"https://cdn.cartpe.in/images/gallery_md/30455c47-3b47-476b-acca-32f3da83a7c8.webp",
        description:"Black leather wallet",
        stock:"15"
    },
    // {
    //     name:"Women's Shoes",
    //     category:"Shoe",
    //     price:"900",
    //     discountedPrice:"850",
    //     offerPercentage:"5",
    //     ratings:"4",
    //     ratingUsers:"45",
    //     image:"https://cdn.cartpe.in/images/category_image_sm/6a2bdc34209e5.png",
    //     description:"Modern womens shoes",
    //     stock:"5"
    // },
    {
        name:"Mens's Shoe",
        category:"shoe",
        price:"1500",
        discountedPrice:"1200",
        offerPercentage:"30",
        ratings:"5",
        ratingUsers:"300",
        image:"	https://cdn.cartpe.in/images/gallery_md/3a26b143-169c-47db-ba85-cd042367d725.webp", 
        description:"cashval shoes",
        stock:"12"  
    },
     {
        name:"Sunglassess",
        category:"Glass",
        price:"200",
        discountedPrice:"100",
        offerPercentage:"50",
        ratings:"5",
        ratingUsers:"30",
        image:"https://cdn.cartpe.in/images/category_image_sm/6877d9996e59c.jpeg", 
        description:"kannadi",
        stock:"208"  
    },
     {
        name:"Shorts",
        category:"Cloths",
        price:"400",
        discountedPrice:"300",
        offerPercentage:"10",
        ratings:"4.9",
        ratingUsers:"35",
        image:"	https://cdn.cartpe.in/images/category_image_sm/6a2c026c6a5ec.png", 
        description:"Good cloths shorts",
        stock:"30"  
    },
     {
        name:"Jackets",
        category:"Leather",
        price:"2500",
        discountedPrice:"2000",
        offerPercentage:"50",
        ratings:"4.3",
        ratingUsers:"50",
        image:"https://cdn.cartpe.in/images/category_image_sm/6a2bd05b9bd64.png", 
        description:"Better fabric cloths",
        stock:"44"  
    },
     {
        name:"Hoodies",
        category:"Nylon",
        price:"3500",
        discountedPrice:"2800",
        offerPercentage:"45",
        ratings:"4",
        ratingUsers:"30",
        image:"	https://cdn.cartpe.in/images/category_image_sm/6a2bd63834623.png", 
        description:"Better for winter season",
        stock:"20"  
    },
      {
        name:"Pants",
        category:"Cotton",
        price:"1500",
        discountedPrice:"1000",
        offerPercentage:"25",
        ratings:"5",
        ratingUsers:"15",
        image:"	https://cdn.cartpe.in/images/category_image_sm/6a2bd6648d04c.png", 
        description:"Long lastic for cloths",
        stock:"70"  
    },
     {
        name:"Watch",
        category:"watch",
        price:"2300",
        discountedPrice:"2000",
        offerPercentage:"30",
        ratings:"3.9",
        ratingUsers:"10",
        image:"https://cdn.cartpe.in/images/gallery_md/8aafb8d0-e610-4981-abc0-354cd6b284e0.webp", 
        description:"Better quality for battery",
        stock:"60"  
    },
     {
        name:"Handbag",
        category:"bag",
        price:"5000",
        discountedPrice:"4000",
        offerPercentage:"10",
        ratings:"5",
        ratingUsers:"90",
        image:"https://cdn.cartpe.in/images/gallery_md/104f743c-3d61-4c08-b65d-c2147e7e033e.webp", 
        description:"premium look for functions",
        stock:"55"  
    },
    {
        name:"Fashion Accessories",
        category:"Accessories",
        price:"900",
        discountedPrice:"850",
        offerPercentage:"5",
        ratings:"4",
        ratingUsers:"45",
        image:"https://cdn.cartpe.in/images/category_image_sm/6a2bf0aba0265.png",
        description:"Modern mens accessories",
        stock:"299"
    },
);

    const handleChange=(e)=>{
        setProduct({...product,[e.target.name]:e.target.value});
    };

    const handleSubmit=async()=>{
        await axios.post("http://localhost:5000/addProduct", product);
    };

    return (
        <div>
            <div className="textField">
                <TextField onChange={handleChange} name="name" value={product.name} label="product Name" />
                <TextField onChange={handleChange} name="category" value={product.category} label="Category" />
                <TextField onChange={handleChange} name="price" value={product.price} label="price" />
                <TextField onChange={handleChange} name="discountedPrice" value={product.discountedPrice} label="DiscountedPrice" />
                <TextField onChange={handleChange} name="offerPercentage" value={product.offerPercentage} label="offerPercentage" />
            </div>

            <div className="textField">
                <TextField onChange={handleChange} name="ratings" value={product.ratings} label="ratings" />
                <TextField onChange={handleChange} name="ratingUsers" value={product.ratingUsers} label="ratingUsers" />
                <TextField onChange={handleChange} name="image" value={product.image} label="image" />
                <TextField onChange={handleChange} name="description" value={product.description} label="description" />
                <TextField onChange={handleChange} name="stock" value={product.stock} label="stock" />
            </div>

            <button onClick={handleSubmit}>Add Product</button>
        </div>
    );
};

export default AddProduct;