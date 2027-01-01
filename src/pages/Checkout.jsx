import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../global-css-file/Checkout.css";
import { Link } from "react-router-dom";

function Checkout() {
    const { cartItems, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fullName: "",
        phone: "",
        email: "",
        address: "",
        city: "",
        pincode: "",
    });

    const [paymentMethod, setPaymentMethod] = useState("cod");
    const [placedOrder, setPlacedOrder] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);

    const deliveryCharge = cartTotal >= 999 ? 0 : 99;
    const grandTotal = cartTotal + deliveryCharge;

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const loadRazorpayScript = () => {
        return new Promise((resolve) => {
            if (window.Razorpay) {
                resolve(true);
                return;
            }

            const script = document.createElement("script");

            script.src =
                "https://checkout.razorpay.com/v1/checkout.js";

            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);

            document.body.appendChild(script);
        });
    };


    const openRazorpayCheckout = async () => {
        try {
            setIsProcessing(true);

            const loaded = await loadRazorpayScript();

            if (!loaded) {
                alert("Razorpay could not be loaded.");
                setIsProcessing(false);
                return;
            }

            const options = {
                key: "rzp_test_YOUR_TEST_KEY_ID",
                amount: Math.round(grandTotal * 100),
                currency: "INR",
                name: "SOLENE",
                description: "Fashion Order Payment",

                prefill: {
                    name: formData.fullName,
                    email: formData.email,
                    contact: formData.phone,
                },

                theme: {
                    color: "#171717",
                },

                handler: function (paymentResponse) {

                    alert("Razorpay test checkout completed. Backend verification is still required.");

                    console.log("Razorpay response:", paymentResponse);
                    setIsProcessing(false);
                },

                modal: {
                    ondismiss: () => {
                        setIsProcessing(false);
                    },
                },
            };

            const razorpay = new window.Razorpay(options);

            razorpay.on("payment.failed", (response) => {
                setIsProcessing(false);

                alert(
                    response.error.description ||
                    "Test payment failed."
                );
            });

            razorpay.open();

        } catch (error) {
            console.error("Razorpay error:", error);
            alert("Unable to open Razorpay checkout.");
            setIsProcessing(false);
        }
    };

    const handlePlaceOrder = async (e) => {
        e.preventDefault();

        if (isProcessing) return;

        if (cartItems.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        if (paymentMethod === "razorpay") {
            await openRazorpayCheckout();
            return;
        }

        // Cash on Delivery demo
        setIsProcessing(true);

        const orderId = `FIN-${Date.now().toString().slice(-6)}`;

        setPlacedOrder({
            orderId,
            fullName: formData.fullName,
            city: formData.city,
            itemCount: cartItems.reduce(
                (sum, item) => sum + item.quantity,
                0
            ),
            total: grandTotal,
            paymentMethod: "cod",
        });

        clearCart();
        setIsProcessing(false);
    };

    // Order confirmation
    if (placedOrder) {
        return (
            <main className="checkout-page">
                <div className="checkout-container">
                    <div className="checkout-empty order-confirmation">

                        <div className="confirmation-icon">✓</div>

                        <h2>Order Placed Successfully!</h2>

                        <p>
                            Thank you,{" "}
                            <strong>{placedOrder.fullName}</strong>.
                            Your order has been confirmed.
                        </p>

                        <div className="confirmation-details">

                            <div className="price-row">
                                <span>Order ID</span>
                                <strong>{placedOrder.orderId}</strong>
                            </div>

                            <div className="price-row">
                                <span>Items</span>
                                <strong>{placedOrder.itemCount}</strong>
                            </div>

                            <div className="price-row">
                                <span>Payment Method</span>
                                <strong>
                                    Cash on Delivery
                                </strong>
                            </div>

                            <div className="price-row">
                                <span>Delivering To</span>
                                <strong>{placedOrder.city}</strong>
                            </div>

                            <div className="price-row total">
                                <span>Total to Pay</span>
                                <strong>₹{placedOrder.total}</strong>
                            </div>

                        </div>

                        <button
                            type="button"
                            className="place-order-btn"
                            onClick={() => navigate("/home")}
                        >
                            CONTINUE SHOPPING
                        </button>

                    </div>
                </div>
            </main>
        );
    }

    // Empty cart
    if (cartItems.length === 0) {
        return (
            <main className="checkout-page">
                <div className="checkout-container">
                    <div className="checkout-empty">

                        <h2>Your bag is empty</h2>

                        <p>
                            Add some products before proceeding to checkout.
                        </p>

                        <button
                            type="button"
                            className="place-order-btn"
                            onClick={() => navigate("/home")}
                        >
                            CONTINUE SHOPPING
                        </button>

                    </div>
                </div>
            </main>
        );
    }

    // Main checkout page
    return (
        <main className="checkout-page">
            <div className="checkout-container">

                <Link to="/women" className="back-home">
                    Back to Home
                </Link>

                <div className="checkout-header">
                    <h1>Checkout</h1>
                    <p>
                        Complete your shipping and payment details
                        to place your order.
                    </p>
                </div>

                <form
                    className="checkout-layout"
                    onSubmit={handlePlaceOrder}
                >

                    {/* LEFT SIDE */}
                    <div className="checkout-form">

                        <section className="checkout-section">
                            <h2>Shipping Details</h2>

                            <div className="form-grid">

                                <div className="form-group">
                                    <label htmlFor="fullName">
                                        Full Name
                                    </label>

                                    <input
                                        id="fullName"
                                        name="fullName"
                                        type="text"
                                        placeholder="Enter your full name"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="phone">
                                        Phone Number
                                    </label>

                                    <input
                                        id="phone"
                                        name="phone"
                                        type="tel"
                                        placeholder="Enter your phone number"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        pattern="[0-9]{10}"
                                        maxLength={10}
                                        required
                                    />
                                </div>

                                <div className="form-group full-width">
                                    <label htmlFor="email">
                                        Email Address
                                    </label>

                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="form-group full-width">
                                    <label htmlFor="address">
                                        Shipping Address
                                    </label>

                                    <textarea
                                        id="address"
                                        name="address"
                                        placeholder="House no., street, landmark"
                                        value={formData.address}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="city">
                                        City
                                    </label>

                                    <input
                                        id="city"
                                        name="city"
                                        type="text"
                                        placeholder="Enter your city"
                                        value={formData.city}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="pincode">
                                        PIN Code
                                    </label>

                                    <input
                                        id="pincode"
                                        name="pincode"
                                        type="text"
                                        placeholder="Enter 6-digit PIN code"
                                        value={formData.pincode}
                                        onChange={handleChange}
                                        pattern="[0-9]{6}"
                                        maxLength={6}
                                        required
                                    />
                                </div>

                            </div>
                        </section>

                        {/* PAYMENT METHOD */}
                        <section className="checkout-section">
                            <h2>Payment Method</h2>

                            <div className="payment-options">

                                <label className="payment-option">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="cod"
                                        checked={paymentMethod === "cod"}
                                        onChange={(e) =>
                                            setPaymentMethod(e.target.value)
                                        }
                                    />

                                    <span>Cash on Delivery</span>
                                </label>

                                <label className="payment-option">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="razorpay"
                                        checked={paymentMethod === "razorpay"}
                                        onChange={(e) =>
                                            setPaymentMethod(e.target.value)
                                        }
                                    />

                                    <span>Pay Online (Razorpay)</span>
                                </label>

                            </div>

                            {paymentMethod === "razorpay" && (
                                <div className="payment-details">
                                    <h3>Pay Online with Razorpay</h3>

                                    <p>
                                        UPI, Google Pay, PhonePe, Paytm,
                                        Credit / Debit Cards and Net Banking.
                                    </p>

                                    <p>
                                        Test mode is being used for UI testing.
                                    </p>
                                </div>
                            )}

                            {paymentMethod === "cod" && (
                                <div className="payment-details">
                                    <h3>Cash on Delivery</h3>

                                    <p>
                                        Pay when your order is delivered.
                                    </p>
                                </div>
                            )}

                        </section>

                    </div>

                    {/* RIGHT SIDE - ORDER SUMMARY */}
                    <aside className="order-summary">

                        <h2>Order Summary</h2>

                        {cartItems.map((item) => (
                            <div
                                className="order-item"
                                key={`${item.id}-${item.selectedSize || ""}-${item.selectedColor || ""}`}
                            >
                                <img
                                    src={item.images?.[0] || item.image}
                                    alt={item.name}
                                />

                                <div className="order-item-details">

                                    <h4>{item.name}</h4>

                                    {item.selectedSize && (
                                        <p>Size: {item.selectedSize}</p>
                                    )}

                                    {item.selectedColor && (
                                        <p>Colour: {item.selectedColor}</p>
                                    )}

                                    <p>Qty: {item.quantity}</p>

                                    <h4>
                                        ₹{item.price * item.quantity}
                                    </h4>

                                </div>
                            </div>
                        ))}

                        <div className="price-details">

                            <div className="price-row">
                                <span>Subtotal</span>
                                <span>₹{cartTotal}</span>
                            </div>

                            <div className="price-row">
                                <span>Delivery</span>

                                <span>
                                    {deliveryCharge === 0
                                        ? "FREE"
                                        : `₹${deliveryCharge}`}
                                </span>
                            </div>

                            <div className="price-row total">
                                <span>Total</span>
                                <span>₹{grandTotal}</span>
                            </div>

                        </div>

                        <button
                            type="submit"
                            className="place-order-btn"
                            disabled={isProcessing}
                        >
                            {isProcessing
                                ? "PROCESSING..."
                                : "PLACE ORDER"}
                        </button>

                        <p className="checkout-security">
                            🔒 Secure checkout & easy 7-day returns
                        </p>

                    </aside>

                </form>
            </div>
        </main>
    );
}

export default Checkout;
