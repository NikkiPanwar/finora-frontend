import banner1 from "../assets/images/banner1.png";
import banner2 from "../assets/images/banner2.png";
import banner3 from "../assets/images/banner3.png";

const products = [
    {
        id: 1,
        name: "Men's T-Shirt",
        category: "men",
        price: 499,
        oldPrice: 999,
        discount: 50,
        image: banner1,
        description: "Comfortable cotton t-shirt for everyday wear.",
    },
    {
        id: 2,
        name: "Casual Shirt",
        category: "women",
        price: 799,
        oldPrice: 1299,
        discount: 38,
        image: banner2,
        description: "Stylish casual shirt for any occasion.",
    },
    {
        id: 3,
        name: "Sports Shoes",
        category: "accessories",
        price: 1499,
        oldPrice: 2499,
        discount: 40,
        image: banner3,
        description: "Lightweight sports shoes built for comfort.",
    },
];

export default products;
