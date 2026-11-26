"use client";

import "./Footer.css";
import Image from "next/image";

const footerData = {
    logo: "team",
    tagline: "Collaboration platform\nfor modern team",
    columns: [
        {
            title: "Company",
            links: ["Product", "Blog", "Support"],
        },
        {
            title: "Features",
            links: [
                "Screen Sharing",
                "iOS & Android Apps",
                "File Sharing",
                "User Management",
            ],
        },
        {
            title: "Contact Us",
            links: [
                "info@teamapp.com",
                "1-800-200-300",
                "1010 Sunset Blv.\nPalo Alto, California",
            ],
        },
    ],
    newsletterTitle: "Stay up to date",
    newsletterDesc: "Subscribe to our newseller",
    placeholder: "Email",
    copyright: "© Copyright Team Inc.",
};

export default function Footer() {
    return (
        <footer className="main-section footer-section">
            <div className="wrap-container">
                <div className="content-container">
                    <div className="footer-top">
                        <div className="footer-brand">
                            <div className="footer-logo">
                                {footerData.logo}
                                <span>.</span>
                            </div>
                            <p className="footer-tagline">{footerData.tagline}</p>
                        </div>

                        {/* Link */}
                        <div className="footer-links-group">
                            {footerData.columns.map((col, idx) => (
                                <div key={idx} className="footer-col">
                                    <h4>{col.title}</h4>
                                    <ul>
                                        {col.links.map((link, linkIdx) => (
                                            <li key={linkIdx}>
                                                <a href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}>
                                                    {link}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>

                        {/* Newsletter */}
                        <div className="footer-col footer-newsletter">
                            <h4>{footerData.newsletterTitle}</h4>
                            <p className="newsletter-sub">{footerData.newsletterDesc}</p>

                            <form
                                className="newsletter-form"
                                onSubmit={(e) => e.preventDefault()}
                            >
                                <div className="input-wrapper">
                                    <input
                                        type="email"
                                        placeholder={footerData.placeholder}
                                        required
                                    />
                                    <button
                                        type="submit"
                                        aria-label="Subscribe"
                                        className="arrow-btn"
                                    >
                                        <Image
                                            src="/arrow.png"
                                            alt="submit"
                                            width={24}
                                            height={24}
                                        />
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    <div className="footer-bottom">
                        <span>{footerData.copyright}</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
