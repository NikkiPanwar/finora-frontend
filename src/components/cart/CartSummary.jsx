import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";

function CartSummary({ onClose }) {

    const { cartTotal } = useCart();
    const navigate = useNavigate();
    const deliveryCharge = cartTotal >= 999 ? 0 : 99;

    return (
        <div className="cart-summary">

            <div>
                <span>Subtotal</span>
                <strong>₹{cartTotal}</strong>
            </div>
            <div>
                <span>Delivery</span>
                <strong>
                    {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
                </strong>
            </div>

            <div className="cart-total">
                <span>Total</span>
                <strong>₹{cartTotal + deliveryCharge}</strong>
            </div>
            <button
                className="checkout-btn"
                onClick={() => {
                    onClose();
                    navigate("/checkout");
                }}
            >
                Proceed to Checkout
            </button>
            <button
                className="continue-shopping"
                onClick={onClose}
            >
                Continue Shopping
            </button>
        </div>
    );
}

export default CartSummary;