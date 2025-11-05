import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import './NavBar.css';

const NavBar = () => {
    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand">
                Mi Tienda Online
            </Link>
            <div className="categories">
                <NavLink to="/category/ropa" className={({ isActive }) => isActive ? "active-category" : "category-link"}>Ropa</NavLink>
                <NavLink to="/category/calzado" className={({ isActive }) => isActive ? "active-category" : "category-link"}>Calzado</NavLink>
                <NavLink to="/category/electronica" className={({ isActive }) => isActive ? "active-category" : "category-link"}>Electrónica</NavLink>
            </div>
            {}
            <div className="cart-widget">
                🛒 0
            </div>
        </nav>
    );
};

export default NavBar;