import { useState } from "react";
import { useParams } from "react-router-dom";
import ProductGallery from "../components/product-detail/ProductGallery";
import ProductInfo from "../components/product-detail/ProductInfo";
import ProductOptions from "../components/product-detail/ProductOptions";
import ProductActions from "../components/product-detail/ProductActions";
import ProductAccordion from "../components/product-detail/ProductAccordion";
import "../global-css-file/ProductDetailsPage.css";
import banner1 from "../assets/images/banner1.png";
import banner2 from "../assets/images/banner2.png";
import banner3 from "../assets/images/banner3.png";
import { Link } from "react-router-dom"


function ProductDetailsPage() {

    const { id } = useParams();
    const [selectedSize, setSelectedSize] = useState("S");
    const [selectedColor, setSelectedColor] = useState("Beige");
    const [quantity, setQuantity] = useState(1);

    const product = {
        id: 101,
        name: "Solene Premium Blazer",
        rating: 4.5,
        reviews: 128,
        price: 1999,
        originalPrice: 2999,
        discount: 33,
        delivery: "Get it by 02 January",
        description: "A timeless wardrobe essential crafted with premium fabric. Designed for effortless styling and everyday elegance.",
        images: [banner1, banner2, banner3, banner3]

    };

    return (
        <main className="product-details-page">
            <div className="product-breadcrumb">
                <Link to="/home" className="back-home">
                    <span>Home</span>
                    <span>/</span>
                </Link>
                <Link to="/women" className="back-home">
                    <span>Women</span>
                    <span>/</span>
                </Link>
                <Link to="/home" className="back-home">
                    <span>Blazers</span>
                    <span>/</span>
                    <strong>{product.name}</strong>
                </Link>
            </div>

            <div className="product-details-layout">
                <div className="product-gallery-section">
                    <ProductGallery
                        images={product.images}
                        productName={product.name}
                    />
                </div>

                <div className="product-information-section">
                    <ProductInfo product={product} />
                    <ProductOptions
                        selectedSize={selectedSize}
                        setSelectedSize={setSelectedSize}
                        selectedColor={selectedColor}
                        setSelectedColor={setSelectedColor}
                        quantity={quantity}
                        setQuantity={setQuantity}
                    />
                    <ProductActions
                        product={product}
                        selectedSize={selectedSize}
                        selectedColor={selectedColor}
                        quantity={quantity}
                    />
                    <ProductAccordion />
                </div>
            </div>
        </main>
    );
}

export default ProductDetailsPage;