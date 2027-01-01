
import { useNavigate, Link } from "react-router-dom";
import "../global-css-file/MyOrders.css";

const demoOrders = [
    {
        id: "SOL-10245",
        date: "28 December 2026",
        status: "Delivered",
        payment: "Razorpay",
        total: 3998,
        items: [
            {
                id: 1,
                name: "Premium Beige Blazer",
                image: "",
                size: "S",
                color: "Beige",
                quantity: 1,
                price: 1999,
            },
            {
                id: 2,
                name: "Classic White Shirt",
                image: "",
                size: "M",
                color: "White",
                quantity: 1,
                price: 1999,
            },
        ],
    },
    {
        id: "SOL-10238",
        date: "25 December 2026",
        status: "Shipped",
        payment: "Cash on Delivery",
        total: 2499,
        items: [
            {
                id: 3,
                name: "Casual Cotton Jacket",
                image: "",
                size: "L",
                color: "Black",
                quantity: 1,
                price: 2499,
            },
        ],
    },
];

function MyOrders() {
    const navigate = useNavigate();

    const openOrder = (order) => {
        navigate(`/order-details/${order.id}`, {
            state: { order },
        });
    };

    return (
        <div className="my-orders-page">
            <div className="my-orders-container">
                <div>
                    <Link to="/home"
                        style={{
                            textDecoration: "none",
                            padding: "10px 18px"
                        }}
                    >Back to Home</Link>
                </div>
                <div className="my-orders-header">
                    <div>
                        <p className="orders-eyebrow">YOUR ACCOUNT</p>
                        <h1>My Orders</h1>
                        <p className="orders-subtitle">
                            View and manage your SOLENE purchases.
                        </p>
                    </div>

                    <button
                        className="orders-shop-btn"
                        onClick={() => navigate("/home")}
                    >
                        CONTINUE SHOPPING
                    </button>
                </div>

                <div className="orders-tabs">
                    <span className="active">All Orders ({demoOrders.length})</span>
                    <span>In Progress</span>
                    <span>Delivered</span>
                </div>

                <div className="orders-list">
                    {demoOrders.map((order) => (
                        <div className="order-card" key={order.id}>

                            <div className="order-card-header">
                                <div className="order-meta">
                                    <div>
                                        <span>ORDER PLACED</span>
                                        <strong>{order.date}</strong>
                                    </div>

                                    <div>
                                        <span>ORDER ID</span>
                                        <strong>{order.id}</strong>
                                    </div>

                                    <div>
                                        <span>TOTAL</span>
                                        <strong>₹{order.total.toLocaleString("en-IN")}</strong>
                                    </div>
                                </div>

                                <span className={`order-status ${order.status.toLowerCase()}`}>
                                    {order.status}
                                </span>
                            </div>

                            <div className="order-card-body">
                                <div className="order-products">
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
                                                <p>
                                                    Size: {item.size} · Colour: {item.color}
                                                </p>
                                                <p>Quantity: {item.quantity}</p>
                                                <strong>₹{item.price.toLocaleString("en-IN")}</strong>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="order-card-actions">
                                    <button
                                        className="order-details-btn"
                                        onClick={() => openOrder(order)}
                                    >
                                        VIEW ORDER DETAILS
                                    </button>

                                    {order.status === "Delivered" && (
                                        <button
                                            className="order-return-btn"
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
                                        <button
                                            className="order-track-btn"
                                            onClick={() => openOrder(order)}
                                        >
                                            TRACK ORDER
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="orders-help">
                    <h3>Need help with your order?</h3>
                    <p>
                        Our customer care team is here to help with your shopping experience.
                    </p>
                    <button onClick={() => navigate("/home")}>
                        CONTINUE SHOPPING
                    </button>
                </div>

            </div>
        </div>
    );
}

export default MyOrders;
