"use client";

import "./Blog.css";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import Navbar from "@/app/blog/navbar/Navbar";
import Footer from "@/app/blog/footer/Footer";
import { blogs } from "@/lib/blogs";

const ITEMS_PER_PAGE = 9;

export default function BlogListPage() {
    const [currentPage, setCurrentPage] = useState(1);
    const pageRef = useRef<HTMLElement | null>(null);

    const totalPages = Math.ceil(blogs.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const currentBlogs = blogs.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    // Title ani
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".blog-header", {
                y: 30,
                opacity: 0,
                duration: 0.7,
                ease: "power3.out",
            });
        }, pageRef);

        return () => ctx.revert();
    }, []);

    // Card ani
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".blog-card", {
                y: 40,
                opacity: 0,
                duration: 0.6,
                stagger: 0.08,
                ease: "power3.out",
                clearProps: "transform",
            });
        }, pageRef);

        return () => ctx.revert();
    }, [currentPage]);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <>
            <Navbar />
            <main ref={pageRef} className="blog-page">
                <div className="wrap-container">
                    <div className="content-container">
                        <div className="blog-header">
                            <h1>Blog</h1>
                            <p>Open-source threaded team chat that helps teams stay productive and focused.</p>
                        </div>

                        <div className="cards-grid">
                            {currentBlogs.map((blog) => (
                                <Link
                                    key={blog.slug}
                                    href={`/blog/${blog.slug}`}
                                    className="blog-card"
                                >
                                    <div className="card-image">
                                        <Image
                                            src={blog.header}
                                            alt={blog.title}
                                            width={400}
                                            height={220}
                                        />
                                    </div>

                                    <div className="card-content">
                                        <div className="card-text">
                                            <h3>{blog.title}</h3>
                                            <p>{blog.desc}</p>
                                        </div>

                                        <div className="card-author">
                                            <Image
                                                src={blog.profile}
                                                alt={blog.name}
                                                width={40}
                                                height={40}
                                                className="author-avatar"
                                            />
                                            <div className="author-meta">
                                                <span className="author-name">{blog.name}</span>
                                                <span className="author-divider">|</span>
                                                <span className="author-date">{blog.date}</span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        <div className="blog-pagination">
                            {currentPage > 1 && (
                                <button
                                    type="button"
                                    className="btn-pagination"
                                    onClick={() => handlePageChange(currentPage - 1)}
                                >
                                    Previous
                                </button>
                            )}

                            {currentPage < totalPages && (
                                <button
                                    type="button"
                                    className="btn-pagination"
                                    onClick={() => handlePageChange(currentPage + 1)}
                                >
                                    Next
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
