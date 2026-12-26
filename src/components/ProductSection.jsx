import ProductCard from "./ProductCard";
import "../global-css-file/ProductSection.css"


function ProductSection({ title, description, products }) {

    return (
        <section className="product-section">
            <div className="section-heading">
                <div>
                    <h2>{title}</h2>
                    <p>{description}</p>
                </div>
                <button className="view-all-button" type="button">
                    View All
                </button>
            </div>

            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </div>
        </section>
    )
}

export default ProductSection;  
