"use client";

import "./Navbar.css";
import Link from "next/link";
import { useEffect, useState } from "react";

const navData = {
    logo: "team",
    logoHref: "/home",
    navLinks: [
        { label: "Product", href: "/product" },
        { label: "Blog", href: "/blog" },
        { label: "Support", href: "/support" },
        { label: "Log In", href: "/login" },
    ],
    navCta: { label: "Get Access", href: "/get-access" },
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
            className={`main-navbar blog-nav ${isScrolled ? "scrolled" : ""} ${
                isHidden ? "hidden" : ""
            } ${menuOpen ? "menu-open" : ""}`}
        >
            <div className="navbar-wrap">
                <nav className="navbar">
                    <Link
                        href={navData.logoHref}
                        className="nav-logo"
                        style={{ textDecoration: "none" }}
                    >
                        {navData.logo}
                        <span>.</span>
                    </Link>

                    {/* Desktop */}
                    <div className="nav-menu">
                        {navData.navLinks.map((item, idx) => (
                            <Link key={idx} href={item.href}>
                                {item.label}
                            </Link>
                        ))}
                        <Link
                            href={navData.navCta.href}
                            className="btn-nav"
                            style={{ textDecoration: "none" }}
                        >
                            {navData.navCta.label}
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
                            href={item.href}
                            onClick={handleLinkClick}
                        >
                            {item.label}
                        </Link>
                    ))}
                    <Link
                        href={navData.navCta.href}
                        className="btn-nav-mobile"
                        onClick={handleLinkClick}
                        style={{ textDecoration: "none" }}
                    >
                        {navData.navCta.label}
                    </Link>
                </div>
            </div>
        </header>
    );
}
