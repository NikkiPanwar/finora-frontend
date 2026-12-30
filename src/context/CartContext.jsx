import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {

    const [cartItems, setCartItems] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    const openCart = () => setIsCartOpen(true);
    const closeCart = () => setIsCartOpen(false);

    const addToCart = (product, selectedSize, selectedColor, quantity = 1) => {

        const existingItem = cartItems.find(
            item =>
                item.id === product.id &&
                item.selectedColor === selectedColor &&
                item.selectedSize === selectedSize
        );

        if (existingItem) {
            setCartItems(prev =>
                prev.map(item =>
                    item.id === product.id &&
                    item.selectedSize === selectedSize &&
                    item.selectedColor === selectedColor
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                )
            );
        } else {
            setCartItems(prev => [
                ...prev,
                {
                    ...product,
                    selectedSize,
                    selectedColor,
                    quantity
                }
            ]);
        }
    };

    const removeFromCart = (id, selectedSize, selectedColor) => {
        setCartItems(prev =>
            prev.filter(item =>
                !(
                    item.id === id &&
                    item.selectedSize === selectedSize &&
                    item.selectedColor === selectedColor
                )
            )
        );
    };

    const updateQuantity = (id, selectedSize, selectedColor, quantity) => {

        if (quantity < 1) return;

        setCartItems(prev =>
            prev.map(item =>
                item.id === id &&
                item.selectedSize === selectedSize &&
                item.selectedColor === selectedColor
                    ? { ...item, quantity }
                    : item
            )
        );
    };

    const clearCart = () => setCartItems([]);

    const cartTotal = cartItems.reduce(
        (total, item) => total + item.price * item.quantity, 0
    );

    const cartCount = cartItems.reduce(
        (count, item) => count + item.quantity, 0
    );

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                cartTotal,
                cartCount,
                isCartOpen,
                openCart,
                closeCart
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => useContext(CartContext);