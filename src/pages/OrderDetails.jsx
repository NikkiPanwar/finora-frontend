
import { useLocation, useNavigate, useParams } from "react-router-dom";
import "../global-css-file/MyOrders.css";

function OrderDetails() {
    const navigate = useNavigate();
    const location = useLocation();
    const { orderId } = useParams();

    const order = location.state?.order;

    if (!order) {
        return (
            <div className="my-orders-page">
                <div className="orders-empty">
                    <h2>Order details unavailable</h2>
                    <p>Please open this order from your My Orders page.</p>
                    <button
                        className="order-details-btn"
                        onClick={() => navigate("/my-orders")}
                    >
                        BACK TO MY ORDERS
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="my-orders-page">
            <div className="my-orders-container">

                <button
                    className="order-back-btn"
                    onClick={() => navigate("/my-orders")}
                >
                    ← Back to My Orders
                </button>

                <div className="order-details-heading">
                    <p className="orders-eyebrow">ORDER INFORMATION</p>
                    <h1>Order Details</h1>
                    <p>Order ID: {orderId}</p>
                </div>

                <div className="order-detail-grid">
                    <section className="order-detail-panel">
                        <h2>Ordered Products</h2>

                        {order.items.map((item) => (
                            <div className="order-product" key={item.id}>
                                <div className="order-product-image">
                                    {item.image ? (
                                        <img src={item.image} alt={item.name} />
                                    ) : (
                                        <span>SOLENE</span>
                                    )}
                                </div>

                                <div className="order-product-info">
                                    <h3>{item.name}</h3>
                                    <p>Size: {item.size} · Colour: {item.color}</p>
                                    <p>Quantity: {item.quantity}</p>
                                    <strong>₹{item.price.toLocaleString("en-IN")}</strong>
                                </div>
                            </div>
                        ))}
                    </section>

                    <section className="order-detail-panel">
                        <h2>Order Summary</h2>

                        <div className="detail-row">
                            <span>Order ID</span>
                            <strong>{order.id}</strong>
                        </div>

                        <div className="detail-row">
                            <span>Order Date</span>
                            <strong>{order.date}</strong>
                        </div>

                        <div className="detail-row">
                            <span>Order Status</span>
                            <strong>{order.status}</strong>
                        </div>

                        <div className="detail-row">
                            <span>Payment Method</span>
                            <strong>{order.payment}</strong>
                        </div>

                        <div className="detail-row total">
                            <span>Total Amount</span>
                            <strong>₹{order.total.toLocaleString("en-IN")}</strong>
                        </div>

                        {order.status === "Delivered" && (
                            <button
                                className="order-return-btn full-width"
                                onClick={() =>
                                    navigate("/return-exchange", {
                                        state: { order },
                                    })
                                }
                            >
                                RETURN / EXCHANGE
                            </button>
                        )}

                        {order.status === "Shipped" && (
                            <p className="order-info-note">
                                Your order is on its way. Tracking integration will be added later.
                            </p>
                        )}
                    </section>
                </div>
            </div>
        </div>
    );
}

export default OrderDetails;
