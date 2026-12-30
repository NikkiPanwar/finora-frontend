
import { useState } from "react";
import "../../global-css-file/ProductOptions.css";

function ProductOptions() {

    const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

    const colors = [
        { name: "Beige", code: "#C9AD8D" },
        { name: "Black", code: "#222222" },
        { name: "Brown", code: "#795548" },
        { name: "White", code: "#F5F2EC" }
    ];

    const [selectedSize, setSelectedSize] = useState("S");
    const [selectedColor, setSelectedColor] = useState("Beige");
    const [quantity, setQuantity] = useState(1);

    return (
        <div className="product-options">
            <div className="option-group">

                <div className="option-heading">
                    <h3>Select Size</h3>
                    <span>Size Guide</span>
                </div>

                <div className="size-options">

                    {sizes.map((size) => (
                        <button
                            key={size}
                            className={`size-button ${selectedSize === size ? "selected" : ""
                                }`}
                            onClick={() => setSelectedSize(size)}
                        >
                            {size}
                        </button>
                    ))}
                </div>
            </div>

            <div className="option-group">
                <h3>Select Colour</h3>
                <div className="color-options">
                    {colors.map((color) => (
                        <button
                            key={color.name}
                            className={`color-button ${selectedColor === color.name ? "selected" : ""
                                }`}
                            style={{ backgroundColor: color.code }}
                            title={color.name}
                            aria-label={color.name}
                            onClick={() => setSelectedColor(color.name)}
                        />
                    ))}

                </div>

                <p className="selected-color">
                    Colour: {selectedColor}
                </p>

            </div>
            <div className="option-group">
                <h3>Quantity</h3>
                <div className="quantity-selector">

                    <button
                        onClick={() => setQuantity(
                            (prev) => Math.max(1, prev - 1)
                        )}
                        disabled={quantity === 1}
                    >
                        −
                    </button>
                    <span>{quantity}</span>
                    <button
                        onClick={() => setQuantity(
                            (prev) => prev + 1
                        )}
                    >
                        +
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProductOptions;
