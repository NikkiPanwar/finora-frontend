import { useCart } from "../../context/CartContext";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";
import "../../global-css-file/CartDrawer.css";

function CartDrawer({ isOpen, onClose }) {

    const { cartItems, cartCount } = useCart();
    if (!isOpen) return null;

    return (
        <div className="cart-overlay" onClick={onClose}>
            <div
                className="cart-drawer"
                onClick={e => e.stopPropagation()}
            >
                <div className="cart-header">
                    <h2>Shopping Bag ({cartCount})</h2>
                    <button onClick={onClose}> ×</button>
                </div>

                <div className="cart-body">
                    {cartItems.length === 0 ? (
                        <div className="empty-cart">
                            <h3>Your bag is empty</h3>
                            <p>Discover something beautiful today.</p>
                        </div>
                    ) : (

                        cartItems.map(item => (
                            <CartItem
                                key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                                item={item}
                            />
                        ))
                    )}
                </div>

                {cartItems.length > 0 && (
                    <CartSummary onClose={onClose} />
                )}
            </div>
        </div>
    );
}

export default CartDrawer;