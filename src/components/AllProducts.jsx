import ProductSection from "./ProductSection";
import banner1 from "../assets/images/banner1.png";
import banner2 from "../assets/images/banner2.png";
import banner3 from "../assets/images/banner3.png";

  
export const menProducts = [
    {
        id: 1,
        name: "Men's T-Shirt",
        price: 499,
        oldPrice: 999,
        discount: 50,
        image: banner1
    },
    {
        id: 2,
        name: "Casual Shirt",
        price: 799,
        oldPrice: 1299,
        discount: 38,
        image: banner2
    },
    {
        id: 3,
        name: "Denim Jeans",
        price: 1099,
        oldPrice: 1999,
        discount: 45,
        image: banner3
    },
    {
        id: 4,
        name: "Sports Shoes",
        price: 1499,
        oldPrice: 2499,
        discount: 40,
        image: banner1
    }
];

export const womenProducts=[{
        id:1,
        name:"Women's T-Shirt",
        price:399,
        oldPrice:999,
        discount:50,
        image:banner1
    },
    {
        id:2,
        name:"Casual test",
        price:799,
        oldPrice:1299,
        discount:38,
        image:banner2
    },
    {
        id:3,
        name:"fff",
        price:1099,
        oldPrice:1999,
        discount:45,
        image:banner2
    },
    {
        id:4,
        name:"aaaa",
        price:1499,
        oldPrice:2499,
        discount:40,
        image:banner3
    }
    
]

export const kidsProducts = [
    {
        id: 9,
        name: "Boys T-Shirt",
        price: 499,
        oldPrice: 799,
        discount: 38,
        image: banner1
    },
    {
        id: 10,
        name: "Girls Dress",
        price: 699,
        oldPrice: 1199,
        discount: 42,
        image: banner2
    },
    {
        id: 11,
        name: "Kids Shoes",
        price: 899,
        oldPrice: 1299,
        discount: 31,
        image: banner3
    },
    {
        id: 12,
        name: "School Bag",
        price: 799,
        oldPrice: 1199,
        discount: 33,
        image: banner3
    }
];

export const otherProducts=[

    {
        id:1,
        name:"glocery",
        price:99,
        oldPrice:777,
        discount:55,
        image:banner1
    },    
    {
        id:2,
        name:"cosmetic",
        price:99,
        oldPrice:777,
        discount:55,
        image:banner2
    },
    {
        id:3,
        name:"jwellary",
        price:99,
        oldPrice:777,
        discount:55,
        image:banner3
    },
    {
        id:4,
        name:"electronic",
        price:99,
        oldPrice:777,
        discount:55,
        image:banner1
    }
    
]

function AllProducts() {


    return (
        <>
        
            <ProductSection
                title="Men's Collection"
                description="Upgrade your style with the latest trends."
                products={menProducts}
                viewLink="/men"
            />

            <ProductSection
                title="Women's Collection"
                description="style elegant, style stylish."
                products={womenProducts}
                viewLink="/women"
            />

            <ProductSection
                title="Kid's Collection"
                description="Cute styles for little fashion lovers."
                products={kidsProducts}
                viewLink="/kid"
            />

            <ProductSection
                title="other's Collection"
                description="Cute styles for love once"
                products={otherProducts}
                viewLink="/other"
            />

        </>
    )

}



export default AllProducts;
