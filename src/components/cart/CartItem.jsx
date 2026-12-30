import { useCart } from "../../context/CartContext";

function CartItem({ item }) {

    const { updateQuantity, removeFromCart } = useCart();

    return (
        <div className="cart-item">
            <img
                src={item.images[0]}
                alt={item.name}
            />

            <div className="cart-item-details">
                <h4>{item.name}</h4>
                <p>Size: {item.selectedSize}</p>
                <p>Colour: {item.selectedColor}</p>
                <h4>₹{item.price}</h4>

                <div className="quantity-control">

                    <button
                        onClick={() =>
                            updateQuantity(
                                item.id,
                                item.selectedSize,
                                item.selectedColor,
                                item.quantity - 1
                            )} >-</button>

                    <span>{item.quantity}</span>

                    <button
                        onClick={() =>
                            updateQuantity(
                                item.id,
                                item.selectedSize,
                                item.selectedColor,
                                item.quantity + 1
                            )
                        }
                    >+</button>
                </div>
                <button
                    className="remove-btn"
                    onClick={() =>
                        removeFromCart(
                            item.id,
                            item.selectedSize,
                            item.selectedColor
                        )}>
                    Remove
                </button>
            </div>
        </div>
    );
}

export default CartItem;