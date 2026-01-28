import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo.jpg';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggle = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top shadow-sm">
            <div className="container">
                <Link to="/" className="navbar-brand d-flex align-items-center" onClick={closeMenu}>
                    <img src={logo} alt="Blue Craft Properties" style={{ height: '50px', width: 'auto' }} className="me-2" />
                    <div className="d-flex align-items-center ms-2" style={{ fontFamily: "'Nunito', sans-serif" }}>
                        <span className="fw-black text-dark" style={{ fontSize: '1.5rem', fontWeight: 900, transform: 'scaleY(0.9)' }}>BlueCraft</span>
                        <span className="fw-bold ms-1" style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0056b3', transform: 'scaleY(0.9)' }}>Properties</span>
                    </div>
                </Link>
                <button
                    className="navbar-toggler"
                    type="button"
                    onClick={toggle}
                    aria-controls="navbarNav"
                    aria-expanded={isOpen}
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="navbarNav">
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-lg-4">
                        <li className="nav-item">
                            <Link to="/" className="nav-link text-secondary fw-bold" onClick={closeMenu}>Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/properties" className="nav-link text-secondary fw-bold" onClick={closeMenu}>Properties</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/about" className="nav-link text-secondary fw-bold" onClick={closeMenu}>About Us</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/contact" className="nav-link text-secondary fw-bold" onClick={closeMenu}>Contact</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
