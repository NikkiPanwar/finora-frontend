
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../global-css-file/ReturnExchange.css";

function ReturnExchange() {
    const navigate = useNavigate();
    const location = useLocation();

    // Later, this product will come from the customer's actual order.
    const order = location.state?.order;

    const product = order?.items?.[0] || {
        id: 2,
        name: "Solene Premium Blazer",
        image: "",
        price: 1999,
        size: "S",
        color: "Beige",
        quantity: 1,
    };

    const [requestType, setRequestType] = useState("return");
    const [reason, setReason] = useState("");
    const [exchangeSize, setExchangeSize] = useState("");
    const [comments, setComments] = useState("");
    const [images, setImages] = useState([]);
    const [submitted, setSubmitted] = useState(false);

    const previewUrls = images.map((file) => URL.createObjectURL(file));

    useEffect(() => {
        return () => {
            previewUrls.forEach((url) => URL.revokeObjectURL(url));
        };
    }, [images]);

    const handleImageUpload = (event) => {
        const selectedFiles = Array.from(event.target.files);

        setImages((previous) =>
            [...previous, ...selectedFiles].slice(0, 4)
        );

        event.target.value = "";
    };

    const removeImage = (index) => {
        setImages((previous) =>
            previous.filter((_, i) => i !== index)
        );
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!reason) {
            alert("Please select a reason.");
            return;
        }

        if (requestType === "exchange" && !exchangeSize) {
            alert("Please select your preferred exchange size.");
            return;
        }

        // Frontend demo only. No request is sent to a backend yet.
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="return-page">
                <div className="return-success">
                    <div className="success-icon">✓</div>

                    <p className="return-eyebrow">SOLENE CUSTOMER CARE</p>

                    <h1>Request Submitted</h1>

                    <p className="success-description">
                        Your {requestType} request has been submitted successfully.
                        Our team will review your request.
                    </p>

                    <div className="request-reference">
                        <span>Request Reference</span>
                        <strong>SOL-RET-10245</strong>
                    </div>

                    <p className="success-note">
                        This is a demo confirmation. Your request has not yet been
                        saved to a server.
                    </p>

                    <button
                        className="return-primary-btn"
                        onClick={() => navigate("/home")}
                    >
                        CONTINUE SHOPPING
                    </button>

                    <button
                        className="return-text-btn"
                        onClick={() => navigate(-1)}
                    >
                        Go Back
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="return-page">
            <div className="return-container">

                {/* Page Header */}
                <div className="return-header">
                    <button
                        className="return-back-btn"
                        onClick={() => navigate(-1)}
                    >
                        ← Back
                    </button>

                    <p className="return-eyebrow">SOLENE CUSTOMER SERVICE</p>

                    <h1>Return & Exchange</h1>

                    <p>
                        We're here to make your shopping experience better.
                    </p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="return-layout">

                        {/* Left Section */}
                        <div className="return-main">

                            {/* Product Details */}
                            <section className="return-card">
                                <div className="return-section-heading">
                                    <h2>Selected Product</h2>
                                    <span>Order #{order?.id || "SOL-10245"}</span>
                                </div>

                                <div className="return-product">
                                    <div className="return-product-image">
                                        {product.image ? (
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                            />
                                        ) : (
                                            <div className="product-image-placeholder">
                                                SOLENE
                                            </div>
                                        )}
                                    </div>

                                    <div className="return-product-info">
                                        <h3>{product.name}</h3>
                                        <p>Colour: {product.color || "Beige"}</p>
                                        <p>Size: {product.size || "S"}</p>
                                        <p>Quantity: {product.quantity || 1}</p>
                                        <strong>₹{product.price || 1999}</strong>
                                    </div>
                                </div>
                            </section>

                            {/* Request Type */}
                            <section className="return-card">
                                <h2>What would you like to do?</h2>

                                <div className="request-type-options">
                                    <button
                                        type="button"
                                        className={`request-type-card ${requestType === "return" ? "active" : ""
                                            }`}
                                        onClick={() => setRequestType("return")}
                                    >
                                        <span className="request-type-icon">↶</span>
                                        <strong>Return</strong>
                                        <small>Return this product</small>
                                        <span className="request-radio">
                                            {requestType === "return" ? "●" : "○"}
                                        </span>
                                    </button>

                                    <button
                                        type="button"
                                        className={`request-type-card ${requestType === "exchange" ? "active" : ""
                                            }`}
                                        onClick={() => setRequestType("exchange")}
                                    >
                                        <span className="request-type-icon">⇄</span>
                                        <strong>Exchange</strong>
                                        <small>Get another size</small>
                                        <span className="request-radio">
                                            {requestType === "exchange" ? "●" : "○"}
                                        </span>
                                    </button>
                                </div>
                            </section>

                            {/* Reason */}
                            <section className="return-card">
                                <h2>Reason for {requestType}</h2>

                                <p className="return-helper">
                                    Please tell us why you want to
                                    {requestType === "return" ? " return" : " exchange"}
                                    this product.
                                </p>

                                <label className="return-label">
                                    Select a reason *
                                </label>

                                <select
                                    className="return-input"
                                    value={reason}
                                    onChange={(e) => setReason(e.target.value)}
                                    required
                                >
                                    <option value="">Choose a reason</option>
                                    <option value="Size is too small">
                                        Size is too small
                                    </option>
                                    <option value="Size is too large">
                                        Size is too large
                                    </option>
                                    <option value="Product looks different">
                                        Product looks different
                                    </option>
                                    <option value="Wrong product received">
                                        Wrong product received
                                    </option>
                                    <option value="Product is damaged">
                                        Product is damaged
                                    </option>
                                    <option value="Quality not as expected">
                                        Quality not as expected
                                    </option>
                                    <option value="Other">
                                        Other reason
                                    </option>
                                </select>

                                {/* Exchange Size */}
                                {requestType === "exchange" && (
                                    <div className="exchange-size-section">
                                        <label className="return-label">
                                            Select preferred size *
                                        </label>

                                        <div className="exchange-sizes">
                                            {["XS", "S", "M", "L", "XL", "XXL"].map(
                                                (size) => (
                                                    <button
                                                        type="button"
                                                        key={size}
                                                        className={`exchange-size ${exchangeSize === size ? "selected" : ""
                                                            }`}
                                                        onClick={() => setExchangeSize(size)}
                                                    >
                                                        {size}
                                                    </button>
                                                )
                                            )}
                                        </div>
                                    </div>
                                )}
                            </section>

                            {/* Comments */}
                            <section className="return-card">
                                <h2>Additional Information</h2>

                                <label className="return-label">
                                    Tell us more (optional)
                                </label>

                                <textarea
                                    className="return-input return-textarea"
                                    placeholder="Write any additional details here..."
                                    value={comments}
                                    onChange={(e) => setComments(e.target.value)}
                                    rows="4"
                                />
                            </section>

                            {/* Image Upload */}
                            <section className="return-card">
                                <h2>Upload Product Images</h2>

                                <p className="return-helper">
                                    Upload photos if your product is damaged or incorrect.
                                    You can add up to 4 images.
                                </p>

                                <label className="image-upload-area">
                                    <span className="upload-icon">＋</span>
                                    <strong>Upload Images</strong>
                                    <small>JPG, PNG · Maximum 4 images</small>

                                    <input
                                        type="file"
                                        accept="image/png,image/jpeg,image/webp"
                                        multiple
                                        onChange={handleImageUpload}
                                        disabled={images.length >= 4}
                                    />
                                </label>

                                {previewUrls.length > 0 && (
                                    <div className="uploaded-images">
                                        {previewUrls.map((url, index) => (
                                            <div className="uploaded-image" key={url}>
                                                <img src={url} alt={`Upload ${index + 1}`} />

                                                <button
                                                    type="button"
                                                    onClick={() => removeImage(index)}
                                                    aria-label="Remove image"
                                                >
                                                    ×
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </section>
                        </div>

                        {/* Right Section */}
                        <aside className="return-sidebar">
                            <div className="return-card request-summary">
                                <h2>Request Summary</h2>

                                <div className="summary-row">
                                    <span>Request Type</span>
                                    <strong>
                                        {requestType === "return" ? "Return" : "Exchange"}
                                    </strong>
                                </div>

                                <div className="summary-row">
                                    <span>Product</span>
                                    <strong>{product.name}</strong>
                                </div>

                                <div className="summary-row">
                                    <span>Reason</span>
                                    <strong>{reason || "Not selected"}</strong>
                                </div>

                                {requestType === "exchange" && (
                                    <div className="summary-row">
                                        <span>New Size</span>
                                        <strong>{exchangeSize || "Not selected"}</strong>
                                    </div>
                                )}

                                <div className="summary-row">
                                    <span>Product Value</span>
                                    <strong>₹{product.price || 1999}</strong>
                                </div>

                                <button
                                    type="submit"
                                    className="return-primary-btn"
                                >
                                    SUBMIT REQUEST
                                </button>

                                <p className="return-secure-note">
                                    Your request will be reviewed by our customer care team.
                                </p>
                            </div>

                            <div className="return-policy-card">
                                <span>ⓘ</span>
                                <div>
                                    <h3>Before You Submit</h3>
                                    <p>
                                        Please ensure the product is eligible under the
                                        store's return and exchange policy.
                                    </p>
                                    <p>
                                        Actual eligibility, pickup and refund conditions
                                        will be confirmed once the policy is configured.
                                    </p>
                                </div>
                            </div>
                        </aside>

                    </div>
                </form>
            </div>
        </div>
    );
}

export default ReturnExchange;
