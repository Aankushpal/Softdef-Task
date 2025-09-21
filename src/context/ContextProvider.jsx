import React, { useState } from 'react'
import contextData from './CreateContext'

const ContextProvider = ({ children }) => {
    const [uniqueData, setUniqueData] = useState([])
    const [filteredData, setFilteredData] = useState([]);
    const [isUnique, setIsUnique] = useState(false)
    const [selectedColor, setSelectedColor] = useState(null);
    const [selectedBrand, setSelectedBrand] = useState(null);
    const [selectedPrice, setSelectedPrice] = useState(null);

    // Clear filter functions
    const clearColorFilter = () => setSelectedColor(null);
    const clearBrandFilter = () => setSelectedBrand(null);
    const clearPriceFilter = () => setSelectedPrice(null);

    const data = [
        // MarsWear (4 products)
        {
            "id": 1,
            "productName": "Classic White T-Shirt",
            "productType": "Clothing",
            "productSize": ["S", "M", "L", "XL"],
            "productPrice": 499,
            "productRating": 5,
            "productImage": "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=500&q=80",
            "brand": "MarsWear",
            "inStock": true,
            "description": "Soft cotton white t-shirt with round neck and short sleeves."
        },
        {
            "id": 2,
            "productName": "Denim Jeans",
            "productType": "Clothing",
            "productSize": ["30", "32", "34", "36"],
            "productPrice": 1499,
            "productRating": 3,
            "productImage": "https://www.urbanofashion.com/cdn/shop/files/mxjean-004-lblue-2.jpg?v=1727181931",
            "brand": "MarsWear",
            "inStock": true,
            "description": "Slim fit blue denim jeans made with stretchable fabric."
        },
        {
            "id": 3,
            "productName": "Hoodie Sweatshirt",
            "productType": "Clothing",
            "productSize": ["M", "L", "XL"],
            "productPrice": 1199,
            "productRating": 2,
            "productImage": "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=500&q=80",
            "brand": "MarsWear",
            "inStock": false,
            "description": "Warm fleece hoodie with kangaroo pocket and adjustable hood."
        },
        {
            "id": 4,
            "productName": "Sports Shorts",
            "productType": "Clothing",
            "productSize": ["S", "M", "L"],
            "productPrice": 699,
            "productRating": 1,
            "productImage": "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=500&q=80",
            "brand": "MarsWear",
            "inStock": true,
            "description": "Lightweight breathable shorts suitable for running and gym."
        },
        {
            "id": 5,
            "productName": "Running Sneakers",
            "productType": "Footwear",
            "productSize": [7, 8, 9, 10, 11],
            "productPrice": 2499,
            "productRating": 2,
            "productImage": "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcS4zdRa9IcZfM_Jg_u-dzGz8Gj6Z5XDoFQU4UznKVD_sSD65cw3ugOFyCkgShQJCVdzQddAF9W0JGU0x04FefSo6_JfD4Q22l0ebQI91ZY",
            "brand": "SportX",
            "inStock": true,
            "description": "Lightweight running shoes with breathable mesh and cushioned sole."
        },
        {
            "id": 6,
            "productName": "Basketball Shoes",
            "productType": "Footwear",
            "productSize": [8, 9, 10, 11],
            "productPrice": 2999,
            "productRating": 5,
            "productImage": "https://m.media-amazon.com/images/I/71olnu3dScL.jpg",
            "brand": "SportX",
            "inStock": true,
            "description": "High ankle basketball shoes with strong grip and ankle support."
        },
        {
            "id": 7,
            "productName": "Sports Sandals",
            "productType": "Footwear",
            "productSize": [6, 7, 8, 9],
            "productPrice": 1299,
            "productRating": 3,
            "productImage": "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcREwuUlijzEaFJsgAfD8NeFz_JsfMorcZB1PQDcYNxJGieDUEQ3YzRff29nOXrptbtGZYPpGimmOu7RVbx763q5IUgzTVVRQWFpu_4pFy-e",
            "brand": "SportX",
            "inStock": true,
            "description": "Durable sports sandals for outdoor and casual wear."
        },
        {
            "id": 8,
            "productName": "Football Cleats",
            "productType": "Footwear",
            "productSize": [7, 8, 9, 10],
            "productPrice": 3499,
            "productRating": 1,
            "productImage": "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQ7GWtrdN_DjiuHB8Jn3Z-xMRCDO20OLVW7ZI4eI_KZrPTBpcGkE8Oy4_CT419ERMoMHLqpR5Gw4y188laHtWCf3QP4ZjCH0wdsDa7B3taUonJYH8TWE9WVZ_0",
            "brand": "SportX",
            "inStock": false,
            "description": "Professional football shoes designed for strong ground grip."
        },
        {
            "id": 9,
            "productName": "Casual Loafers",
            "productType": "Footwear",
            "productSize": [7, 8, 9, 10],
            "productPrice": 1599,
            "productRating": 4,
            "productImage": "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=500&q=80",
            "brand": "SportX",
            "inStock": true,
            "description": "Comfortable slip-on loafers for casual and semi-formal use."
        },
        {
            "id": 10,
            "productName": "Leather Wallet",
            "productType": "Accessories",
            "productSize": "Standard",
            "productPrice": 899,
            "productRating": 3,
            "productImage": "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=500&q=80",
            "brand": "UrbanStyle",
            "inStock": true,
            "description": "Genuine leather wallet with multiple compartments for cards and cash."
        },
        {
            "id": 11,
            "productName": "Sunglasses",
            "productType": "Accessories",
            "productSize": "One Size",
            "productPrice": 1299,
            "productRating": 2,
            "productImage": "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=500&q=80",
            "brand": "UrbanStyle",
            "inStock": true,
            "description": "Stylish UV-protected sunglasses for men and women."
        },
        {
            "id": 12,
            "productName": "Leather Belt",
            "productType": "Accessories",
            "productSize": ["M", "L", "XL"],
            "productPrice": 699,
            "productRating": 5,
            "productImage": "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=500&q=80",
            "brand": "UrbanStyle",
            "inStock": true,
            "description": "Durable leather belt with adjustable buckle."
        },
        {
            "id": 13,
            "productName": "Bluetooth Headphones",
            "productType": "Electronics",
            "productSize": "One Size",
            "productPrice": 3499,
            "productRating": 3,
            "productImage": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=500&q=80",
            "brand": "SoundMax",
            "inStock": true,
            "description": "Wireless over-ear headphones with noise cancellation and deep bass."
        },
        {
            "id": 14,
            "productName": "Smartphone",
            "productType": "Electronics",
            "productSize": "128GB",
            "productPrice": 15999,
            "productRating": 2,
            "productImage": "https://images.unsplash.com/photo-1517263904808-5dc0d6e1b8d4?auto=format&fit=crop&w=500&q=80",
            "brand": "SoundMax",
            "inStock": true,
            "description": "Latest Android smartphone with powerful processor and AMOLED display."
        },
        {
            "id": 15,
            "productName": "Wireless Earbuds",
            "productType": "Electronics",
            "productSize": "One Size",
            "productPrice": 2999,
            "productRating": 5,
            "productImage": "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=500&q=80",
            "brand": "SoundMax",
            "inStock": false,
            "description": "Compact wireless earbuds with charging case and touch controls."
        },
        {
            "id": 16,
            "productName": "Smartwatch",
            "productType": "Electronics",
            "productSize": "One Size",
            "productPrice": 4999,
            "productRating": 1,
            "productImage": "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=500&q=80",
            "brand": "SoundMax",
            "inStock": true,
            "description": "Smartwatch with fitness tracking, notifications, and heart rate monitor."
        },
        {
            "id": 17,
            "productName": "Portable Speaker",
            "productType": "Electronics",
            "productSize": "One Size",
            "productPrice": 1999,
            "productRating": 4,
            "productImage": "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=500&q=80",
            "brand": "SoundMax",
            "inStock": true,
            "description": "Bluetooth portable speaker with powerful sound and waterproof design."
        },
        {
            "id": 18,
            "productName": "Noise Cancelling Mic",
            "productType": "Electronics",
            "productSize": "One Size",
            "productPrice": 999,
            "productRating": 2,
            "productImage": "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=500&q=80",
            "brand": "SoundMax",
            "inStock": true,
            "description": "High quality noise cancelling microphone for streaming and calls."
        },
        {
            "id": 19,
            "productName": "Water Bottle",
            "productType": "Home & Kitchen",
            "productSize": "1L",
            "productPrice": 699,
            "productRating": 3,
            "productImage": "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=500&q=80",
            "brand": "HydroPure",
            "inStock": true,
            "description": "Durable stainless steel water bottle, keeps drinks cold for 24 hours."
        },
        {
            "id": 20,
            "productName": "Non-Stick Fry Pan",
            "productType": "Home & Kitchen",
            "productSize": "28cm",
            "productPrice": 1299,
            "productRating": 2,
            "productImage": "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=500&q=80",
            "brand": "HydroPure",
            "inStock": true,
            "description": "Premium non-stick fry pan with heat-resistant handle."
        },
            {
                "id": 5,
                "productName": "Running Sneakers",
                "productType": "Footwear",
                "productSize": [7, 8, 9, 10, 11],
                "productPrice": 2499,
                "productRating": 2,
                "productImage": "https://images.unsplash.com/photo-1517263904808-5dc0d6e1b8d4?auto=format&fit=crop&w=500&q=80",
                "brand": "SportX",
                "inStock": true,
                "description": "Lightweight running shoes with breathable mesh and cushioned sole."
            },
            {
                "id": 6,
                "productName": "Basketball Shoes",
                "productType": "Footwear",
                "productSize": [8, 9, 10, 11],
                "productPrice": 2999,
                "productRating": 5,
                "productImage": "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=500&q=80",
                "brand": "SportX",
                "inStock": true,
                "description": "High ankle basketball shoes with strong grip and ankle support."
            },
            {
                "id": 7,
                "productName": "Sports Sandals",
                "productType": "Footwear",
                "productSize": [6, 7, 8, 9],
                "productPrice": 1299,
                "productRating": 3,
                "productImage": "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=500&q=80",
                "brand": "SportX",
                "inStock": true,
                "description": "Durable sports sandals for outdoor and casual wear."
            },
            {
                "id": 8,
                "productName": "Football Cleats",
                "productType": "Footwear",
                "productSize": [7, 8, 9, 10],
                "productPrice": 3499,
                "productRating": 1,
                "productImage": "https://images.unsplash.com/photo-1506812574058-fc75fa93fead?auto=format&fit=crop&w=500&q=80",
                "brand": "SportX",
                "inStock": false,
                "description": "Professional football shoes designed for strong ground grip."
            },
            {
                "id": 9,
                "productName": "Casual Loafers",
                "productType": "Footwear",
                "productSize": [7, 8, 9, 10],
                "productPrice": 1599,
                "productRating": 4,
                "productImage": "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=500&q=80",
                "brand": "SportX",
                "inStock": true,
                "description": "Comfortable slip-on loafers for casual and semi-formal use."
            },
            {
                "id": 10,
                "productName": "Leather Wallet",
                "productType": "Accessories",
                "productSize": "Standard",
                "productPrice": 899,
                "productRating": 3,
                "productImage": "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=500&q=80",
                "brand": "UrbanStyle",
                "inStock": true,
                "description": "Genuine leather wallet with multiple compartments for cards and cash."
            },
            {
                "id": 11,
                "productName": "Sunglasses",
                "productType": "Accessories",
                "productSize": "One Size",
                "productPrice": 1299,
                "productRating": 2,
                "productImage": "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=500&q=80",
                "brand": "UrbanStyle",
                "inStock": true,
                "description": "Stylish UV-protected sunglasses for men and women."
            },
            {
                "id": 12,
                "productName": "Leather Belt",
                "productType": "Accessories",
                "productSize": ["M", "L", "XL"],
                "productPrice": 699,
                "productRating": 5,
                "productImage": "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=500&q=80",
                "brand": "UrbanStyle",
                "inStock": true,
                "description": "Durable leather belt with adjustable buckle."
            },
            {
                "id": 13,
                "productName": "Bluetooth Headphones",
                "productType": "Electronics",
                "productSize": "One Size",
                "productPrice": 3499,
                "productRating": 3,
                "productImage": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=500&q=80",
                "brand": "SoundMax",
                "inStock": true,
                "description": "Wireless over-ear headphones with noise cancellation and deep bass."
            },
            {
                "id": 14,
                "productName": "Smartphone",
                "productType": "Electronics",
                "productSize": "128GB",
                "productPrice": 15999,
                "productRating": 2,
                "productImage": "https://images.unsplash.com/photo-1517263904808-5dc0d6e1b8d4?auto=format&fit=crop&w=500&q=80",
                "brand": "SoundMax",
                "inStock": true,
                "description": "Latest Android smartphone with powerful processor and AMOLED display."
            },
            {
                "id": 15,
                "productName": "Wireless Earbuds",
                "productType": "Electronics",
                "productSize": "One Size",
                "productPrice": 2999,
                "productRating": 5,
                "productImage": "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=500&q=80",
                "brand": "SoundMax",
                "inStock": false,
                "description": "Compact wireless earbuds with charging case and touch controls."
            },
            {
                "id": 16,
                "productName": "Smartwatch",
                "productType": "Electronics",
                "productSize": "One Size",
                "productPrice": 4999,
                "productRating": 1,
                "productImage": "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=500&q=80",
                "brand": "SoundMax",
                "inStock": true,
                "description": "Smartwatch with fitness tracking, notifications, and heart rate monitor."
            },
            {
                "id": 17,
                "productName": "Portable Speaker",
                "productType": "Electronics",
                "productSize": "One Size",
                "productPrice": 1999,
                "productRating": 4,
                "productImage": "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=500&q=80",
                "brand": "SoundMax",
                "inStock": true,
                "description": "Bluetooth portable speaker with powerful sound and waterproof design."
            },
            {
                "id": 18,
                "productName": "Noise Cancelling Mic",
                "productType": "Electronics",
                "productSize": "One Size",
                "productPrice": 999,
                "productRating": 2,
                "productImage": "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=500&q=80",
                "brand": "SoundMax",
                "inStock": true,
                "description": "High quality noise cancelling microphone for streaming and calls."
            },
            {
                "id": 19,
                "productName": "Water Bottle",
                "productType": "Home & Kitchen",
                "productSize": "1L",
                "productPrice": 699,
                "productRating": 3,
                "productImage": "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=500&q=80",
                "brand": "HydroPure",
                "inStock": true,
                "description": "Durable stainless steel water bottle, keeps drinks cold for 24 hours."
            },
            {
                "id": 20,
                "productName": "Non-Stick Fry Pan",
                "productType": "Home & Kitchen",
                "productSize": "28cm",
                "productPrice": 1299,
                "productRating": 2,
                "productImage": "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=500&q=80",
                "brand": "HydroPure",
                "inStock": true,
                "description": "Premium non-stick fry pan with heat-resistant handle."
            },
                {
                    "id": 3,
                    "productName": "Hoodie Sweatshirt",
                    "productType": "Clothing",
                    "productSize": ["M", "L", "XL"],
                    "productPrice": 1199,
                    "productRating": 2,
                    "productImage": "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=500&q=80",
                    "brand": "MarsWear",
                    "inStock": false,
                    "description": "Warm fleece hoodie with kangaroo pocket and adjustable hood."
                },
                {
                    "id": 4,
                    "productName": "Sports Shorts",
                    "productType": "Clothing",
                    "productSize": ["S", "M", "L"],
                    "productPrice": 699,
                    "productRating": 1,
                    "productImage": "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=500&q=80",
                    "brand": "MarsWear",
                    "inStock": true,
                    "description": "Lightweight breathable shorts suitable for running and gym."
        },
        // UrbanStyle (3 products)
        {
            "id": 10,
            "productName": "Leather Wallet",
            "productType": "Accessories",
            "productSize": "Standard",
            "productPrice": 899,
            "productRating": 3,
            "productImage": "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=500&q=80",
            "brand": "UrbanStyle",
            "inStock": true,
            "description": "Genuine leather wallet with multiple compartments for cards and cash."
        },
        {
            "id": 11,
            "productName": "Sunglasses",
            "productType": "Accessories",
            "productSize": "One Size",
            "productPrice": 1299,
            "productRating": 2,
            "productImage": "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=500&q=80",
            "brand": "UrbanStyle",
            "inStock": true,
            "description": "Stylish UV-protected sunglasses for men and women."
        },
        {
            "id": 12,
            "productName": "Leather Belt",
            "productType": "Accessories",
            "productSize": ["M", "L", "XL"],
            "productPrice": 699,
            "productRating": 5,
            "productImage": "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=500&q=80",
            "brand": "UrbanStyle",
            "inStock": true,
            "description": "Durable leather belt with adjustable buckle."
        },
        // SoundMax (6 products)
        {
            "id": 13,
            "productName": "Bluetooth Headphones",
            "productType": "Electronics",
            "productSize": "One Size",
            "productPrice": 3499,
            "productRating": 3,
            "productImage": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=500&q=80",
            "brand": "SoundMax",
            "inStock": true,
            "description": "Wireless over-ear headphones with noise cancellation and deep bass."
        },
        {
            "id": 14,
            "productName": "Smartphone",
            "productType": "Electronics",
            "productSize": "128GB",
            "productPrice": 15999,
            "productRating": 2,
            "productImage": "https://images.unsplash.com/photo-1517263904808-5dc0d6e1b8d4?auto=format&fit=crop&w=500&q=80",
            "brand": "SoundMax",
            "inStock": true,
            "description": "Latest Android smartphone with powerful processor and AMOLED display."
        },
        {
            "id": 15,
            "productName": "Wireless Earbuds",
            "productType": "Electronics",
            "productSize": "One Size",
            "productPrice": 2999,
            "productRating": 5,
            "productImage": "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=500&q=80",
            "brand": "SoundMax",
            "inStock": false,
            "description": "Compact wireless earbuds with charging case and touch controls."
        },
        {
            "id": 16,
            "productName": "Smartwatch",
            "productType": "Electronics",
            "productSize": "One Size",
            "productPrice": 4999,
            "productRating": 1,
            "productImage": "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=500&q=80",
            "brand": "SoundMax",
            "inStock": true,
            "description": "Smartwatch with fitness tracking, notifications, and heart rate monitor."
        },
        {
            "id": 17,
            "productName": "Portable Speaker",
            "productType": "Electronics",
            "productSize": "One Size",
            "productPrice": 1999,
            "productRating": 4,
            "productImage": "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=500&q=80",
            "brand": "SoundMax",
            "inStock": true,
            "description": "Bluetooth portable speaker with powerful sound and waterproof design."
        },
        {
            "id": 18,
            "productName": "Noise Cancelling Mic",
            "productType": "Electronics",
            "productSize": "One Size",
            "productPrice": 999,
            "productRating": 2,
            "productImage": "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=500&q=80",
            "brand": "SoundMax",
            "inStock": true,
            "description": "High quality noise cancelling microphone for streaming and calls."
        },
        {
            "id": 18,
            "productName": "Wireless Earbuds",
            "productType": "Electronics",
            "productSize": "One Size",
            "productPrice": 2999,
            "productRating": 5,
            "productImage": "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=500&q=80", // Compact wireless earbuds
            "brand": "SoundMax",
            "inStock": false,
            "description": "Compact wireless earbuds with charging case and touch controls."
        },
        {
            "id": 19,
            "productName": "Smartwatch",
            "productType": "Electronics",
            "productSize": "One Size",
            "productPrice": 4999,
            "productRating": 1,
            "productImage": "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=500&q=80", // Smartwatch with fitness tracking
            "brand": "SoundMax",
            "inStock": true,
            "description": "Smartwatch with fitness tracking, notifications, and heart rate monitor."
        },
        {
            "id": 20,
            "productName": "Portable Speaker",
            "productType": "Electronics",
            "productSize": "One Size",
            "productPrice": 1999,
            "productRating": 4,
            "productImage": "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=500&q=80", // Bluetooth portable speaker
            "brand": "SoundMax",
            "inStock": true,
            "description": "Bluetooth portable speaker with powerful sound and waterproof design."
        },

        // HydroPure (2 products)
        {
            "id": 19,
            "productName": "Water Bottle",
            "productType": "Home & Kitchen",
            "productSize": "1L",
            "productPrice": 699,
            "productRating": 3,
            "productImage": "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=500&q=80",
            "brand": "HydroPure",
            "inStock": true,
            "description": "Durable stainless steel water bottle, keeps drinks cold for 24 hours."
        },
        {
            "id": 20,
            "productName": "Non-Stick Fry Pan",
            "productType": "Home & Kitchen",
            "productSize": "28cm",
            "productPrice": 1299,
            "productRating": 2,
            "productImage": "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=500&q=80",
            "brand": "HydroPure",
            "inStock": true,
            "description": "Premium non-stick fry pan with heat-resistant handle."
        }
    ]

    return (
        <contextData.Provider
            value={{
                data,
                uniqueData,
                setUniqueData,
                filteredData,
                setFilteredData,
                isUnique,
                setIsUnique,
                selectedColor,
                setSelectedColor,
                selectedBrand,
                setSelectedBrand,
                selectedPrice,
                setSelectedPrice,
                clearColorFilter,
                clearBrandFilter,
                clearPriceFilter,
            }}
        >
            {children}
        </contextData.Provider>
    )
}
export default ContextProvider;