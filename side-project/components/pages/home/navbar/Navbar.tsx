"use client";

import "./Navbar.css";
import Link from "next/link";
import { useEffect, useState } from "react";

const navData = {
    logo: "team",
    navLinks: ["Product", "Blog", "Support", "Log In"],
    navCta: "Get Access",
};

export default function Navbar() {
    const [isHidden, setIsHidden] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        let lastScrollY = window.scrollY;

        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY > 40) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }

            if (menuOpen) {
                setIsHidden(false);
                lastScrollY = currentScrollY;
                return;
            }

            // Hide
            if (currentScrollY > lastScrollY && currentScrollY > 80) {
                setIsHidden(true);
            } else if (currentScrollY < lastScrollY) {
                setIsHidden(false);
            }

            lastScrollY = currentScrollY;
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [menuOpen]);

    // close onclick
    const handleLinkClick = () => {
        setMenuOpen(false);
    };

    return (
        <header
            className={`main-navbar home-nav ${isScrolled ? "scrolled" : ""} ${
                isHidden ? "hidden" : ""
            } ${menuOpen ? "menu-open" : ""}`}
        >
            <div className="navbar-wrap">
                <nav className="navbar">
                    <Link href="/home" className="nav-logo" style={{ textDecoration: "none" }}>
                        {navData.logo}
                        <span>.</span>
                    </Link>

                    {/* Desktop */}
                    <div className="nav-menu">
                        {navData.navLinks.map((item, idx) => (
                            <Link
                                key={idx}
                                href={`/${item.toLowerCase().replace(" ", "-")}`}
                            >
                                {item}
                            </Link>
                        ))}
                        <Link href="/get-access" className="btn-nav" style={{ textDecoration: "none" }}>
                            {navData.navCta}
                        </Link>
                    </div>

                    {/* Hamburger */}
                    <button
                        type="button"
                        className={`hamburger ${menuOpen ? "active" : ""}`}
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle Menu"
                        aria-expanded={menuOpen}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </nav>
            </div>

            {/* Dropdown */}
            <div className={`mobile-dropdown ${menuOpen ? "open" : ""}`}>
                <div className="mobile-links">
                    {navData.navLinks.map((item, idx) => (
                        <Link
                            key={idx}
                            href={`/${item.toLowerCase().replace(" ", "-")}`}
                            onClick={handleLinkClick}
                        >
                            {item}
                        </Link>
                    ))}
                    <Link
                        href="/get-access"
                        className="btn-nav-mobile"
                        onClick={handleLinkClick}
                        style={{ textDecoration: "none" }}
                    >
                        {navData.navCta}
                    </Link>
                </div>
            </div>
        </header>
    );
}
