import "../../global-css-file/ProductInfo.css";

function ProductInfo({ product }) {


    return (
        <div className="product-info">
            <div className="product-title-section">
                <h1>{product.name}</h1>
                <div className="product-rating">
                    <span>star</span>
                    <span>{product.rating}</span>
                    <span className="review-count">({product.review} Reviews)</span>
                </div>
            </div>

            <div className="product-price-section">
                <span className="current-price">
                    {product.price}
                </span>

                <span className="original-price">
                    {product.originalPrice}
                </span>
                <span className="discount">
                    {product.discount}% OFF
                </span>
            </div>

            <p className="tax-info">Inclusive of all taxes</p>

            <div className="delivery-info">
                <span className="delivery-icon">oo</span>


                <div>
                    <p className="delivery-title">Estimate Delivery</p>
                    <p className="delivery-date">{product.delivery}</p>
                </div>
            </div>

            <div className="product-short-description">
                <p>{product.description}</p>
            </div>
        </div>
    );
}

export default ProductInfo;