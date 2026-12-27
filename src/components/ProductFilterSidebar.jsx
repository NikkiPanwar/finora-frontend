import { useState } from "react";
import "../global-css-file/ProductFilterSidebar.css"



const filterOptions = {
    Category: ["T-Shirts", "Shirts", "Jeans", "Trousers", "Jackets", "Hoodies"],
    Size: ["XS", "S", "M", "L", "XL", "XXL"],
    Color: ["Black", "White", "Beige", "Blue", "Grey", "Green"],
    Brand: ["Nike", "Adidas", "Puma", "Levi's"],
    Discount: ["10% or more", "20% or more", "30% or more", "50% or more"],
};


function ProductFilterSidebar() {
    const [openFilter, setOpenFilters] = useState(["Category"]);
    const [selectedFilter, setSelectedFilters] = useState({});


    const toggleSection = (section) => {
        setOpenFilters((previous) =>
            previous.includes(section)
                ? previous.filter((item) => item !== section)
                : [...previous, section]
        );
    };


    const handleCheckbox = (section, option) => {
        setSelectedFilters((previous) => {
            const current = previous[section] || [];

            return {
                ...previous,
                [section]: current.includes(option)
                    ? current.filter((item) => item !== option) : [...current, option]
            };
        });
    };


    const clearFilters = () => {
        setSelectedFilters({});
    };

    return (
        <aside className="filter-sidebar">
            <div className="filter-heading">
                <h3>FILTERS</h3>
                <button onClick={clearFilters}>Clear All</button>
            </div>

            {Object.entries(filterOptions).map(([section, options]) => (
                <div className="filter-group" key={section}>
                    <button
                        className="filter-title"
                        onClick={() => toggleSection(section)}
                    >
                        <span>{section}</span>
                        <span>{openFilter.includes(section) ? "-" : "+"}</span>
                    </button>



                    {openFilter.includes(section) && (
                        <div className="filter-options">
                            {options.map((option) => (
                                <label key={option} className="filter-option">
                                    <input
                                        type="checkbox"
                                        checked={(selectedFilter[section] || []).includes(option)}
                                        onChange={() => handleCheckbox(section, option)}
                                    />
                                    <span>{option}</span>
                                </label>
                            ))}
                        </div>
                    )}
                </div>
            ))}


            <div className="filter-group">
                <button
                    className="filter-title"
                    onClick={() => toggleSection("Price")}
                >
                    <span>Price</span>
                    <span>{openFilter.includes("Price") ? "−" : "+"}</span>
                </button>

                {openFilter.includes("Price") && (
                    <div className="price-filter">
                        <input type="range" min="500" max="10000" step="500" />
                        <p>₹500 – ₹10,000</p>
                    </div>
                )}
            </div>


        </aside>
    )

}

export default ProductFilterSidebar;