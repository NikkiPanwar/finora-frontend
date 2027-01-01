import { Link } from "react-router-dom";

import {
    Search,
    UserRound,
    Heart,
    ShoppingCart, Package
} from "lucide-react";

import "../global-css-file/Navbar.css";
import { useCart } from "../context/CartContext";

function Navbar() {
    const { openCart, cartCount } = useCart();
    return (
        <>
            <header className="navbar">

                {/* Logo */}
                <div className="navbar-logo">
                    <Link to="/">Finora.</Link>
                </div>

                {/* Search Bar */}
                <div className="navbar-search">
                    <input
                        type="text"
                        placeholder="Search for products..."
                    />
                    <button type="button">
                        <Search size={20} />
                    </button>
                </div>

                {/* Navbar Icons */}
                <div className="navbar-actions">

                    <Link to="/login" className="nav-action">
                        <UserRound size={22} />
                        <span>Account</span>
                    </Link>

                    <Link to="/wishlist" className="nav-action">
                        <Heart size={22} />
                        <span>Wishlist</span>
                    </Link>

                    <Link
                        to="/cart"
                        className="nav-action"
                        onClick={(e) => {
                            e.preventDefault();
                            openCart();
                        }}
                    >
                        <ShoppingCart size={22} />
                        <span>Cart ({cartCount})</span>
                    </Link>

                    <Link to="/my-orders" className="nav-action">
                        <Package size={22} />
                        <span>Orders</span>
                    </Link>

                </div>

            </header>

            <nav className="category-navbar">
                <Link to="/home">Home</Link>
                <Link to="/products?category=men">Men</Link>
                <Link to="/products?category=women">Women</Link>
                <Link to="/products?category=electronics">Electronics</Link>
                <Link to="/products?category=accessories">Accessories</Link>
            </nav>

        </>

    );
}

export default Navbar;
