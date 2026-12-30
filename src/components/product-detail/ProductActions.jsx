
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "../../global-css-file/ProductAction.css";

function ProductActions({ product, selectedSize, selectedColor, quantity }) {

    const [isWishlisted, setIsWishlisted] = useState(false);
    const { addToCart, openCart } = useCart();
    const navigate = useNavigate();

    const handleAddToCart = () => {
        addToCart(product, selectedSize, selectedColor, quantity);
        openCart();
    };

    const handleBuyNow = () => {
        addToCart(product, selectedSize, selectedColor, quantity);
        navigate("/checkout");
    };

    return (
        <div className="product-actions">

            <div className="action-buttons">

                <button
                    className="add-cart-btn"
                    onClick={handleAddToCart}
                >
                    ADD TO CART
                </button>

                <button
                    className="buy-now-btn"
                    onClick={handleBuyNow}
                >
                    BUY NOW
                </button>

                <button
                    className={`wishlist-btn ${
                        isWishlisted ? "wishlisted" : ""
                    }`}
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    aria-label="Toggle wishlist"
                >
                    {isWishlisted ? "♥" : "♡"}
                </button>

            </div>

            <p className="secure-payment">
                🔒 Secure checkout & easy returns
            </p>

        </div>
    );
}

export default ProductActions;
