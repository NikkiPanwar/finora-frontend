import { Heart } from "lucide-react";
import "../global-css-file/ProductCard.css"
import { Link } from "react-router-dom";

function ProductCard({ product }) {

    return (
        <div className="product-card">
            <div className="product-image">
                <Link to={`/product/${product.id}`}>
                    <img src={product.image} alt={product.name} />
                </Link>

                <button className="wishlist-button" type="button">
                    <Heart size={20} />
                </button>
            </div>

            <div className="product-info">
                <h3>{product.name} </h3>
                <div className="product-price">
                    <span className="current-price">{product.price}</span>
                    <span className="old-price">{product.oldPrice}</span>
                    <span className="discount">{product.discount}% OFF</span>
                </div>
            </div>
        </div>
    );
}

export default ProductCard;