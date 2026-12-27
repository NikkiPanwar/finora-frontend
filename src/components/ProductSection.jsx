import ProductCard from "./ProductCard";
import "../global-css-file/ProductSection.css"
import {Link} from "react-router-dom";


function ProductSection({ title, description, products, viewLink }) {

    return (
        <section className="product-section">
            <div className="section-heading">
                <div>
                    <h2>{title}</h2>
                    <p>{description}</p>
                </div>
                <Link to ={viewLink} className="view-all-button">
                    View All
                </Link>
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
