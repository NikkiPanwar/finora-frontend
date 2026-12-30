
import { useState } from "react";
import "../../global-css-file/ProductAccordion.css";

function ProductAccordion() {

    const [activeIndex, setActiveIndex] = useState(null);

    const accordionItems = [
        {
            title: "Offers Available",
            content: "Get exciting offers on selected products. Enjoy special discounts and bank offers during checkout."
        },
        {
            title: "Product Details",
            content: "Premium quality fabric, comfortable fit and modern design. Perfect for casual and formal occasions."
        },
        {
            title: "Delivery & Returns",
            content: "Easy returns within 7 days of delivery. Delivery availability depends on your location and PIN code."
        }
    ];

    const toggleAccordion = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <div className="product-accordion">

            {accordionItems.map((item, index) => (

                <div className="accordion-item" key={index}>

                    <button
                        className="accordion-header"
                        onClick={() => toggleAccordion(index)}
                        aria-expanded={activeIndex === index}
                    >
                        <span>{item.title}</span>

                        <span className="accordion-icon">
                            {activeIndex === index ? "−" : "+"}
                        </span>
                    </button>

                    {activeIndex === index && (
                        <div className="accordion-content">
                            <p>{item.content}</p>
                        </div>
                    )}

                </div>

            ))}

        </div>
    );
}

export default ProductAccordion;
