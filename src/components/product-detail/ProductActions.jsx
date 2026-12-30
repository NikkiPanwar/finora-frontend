
import { useState } from "react";
import "../../global-css-file/ProductAction.css";

function ProductActions() {

    const [isWishlisted, setIsWishlisted] = useState(false);

    const handleAddToCart = () => {
        alert("Product added to cart!");
    };

    const handleBuyNow = () => {
        alert("Redirecting to checkout!");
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
