
import { useState } from "react";
import "../../global-css-file/ProductGallery.css";

function ProductGallery({ images, productName }) {

    const [selectedImage, setSelectedImage] = useState(0);

    return (
        <div className="product-gallery">

            <div className="main-product-image">
                <img
                    src={images[selectedImage]}
                    alt={productName}
                />
            </div>

            <div className="product-thumbnails">

                {images.map((image, index) => (
                    <div
                        key={index}
                        className={`thumbnail ${selectedImage === index ? "active" : ""}`}
                        onClick={() => setSelectedImage(index)}
                    >
                        <img src={image} alt={`${productName} view ${index + 1}`} />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ProductGallery;
