// to provide metadata for slug pages
// export async function generateMetadata({ params }: {params: Promise<{slug: string}>}) {
//   const {slug}:any = await params;
//   const post = await getPost(slug);
//   return {
//     title: post.title,
//     description: post.excerpt,
//     alternates: {canonical: `/blog/${slug}`}
//   }
// }

import "./BlogDetail.css";
import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Navbar from "@/app/blog/navbar/Navbar";
import Footer from "@/app/blog/footer/Footer";
import { blogs, getBlogBySlug } from "@/lib/blogs";

export async function generateStaticParams() {
    return blogs.map((blog) => ({
        slug: blog.slug,
    }));
}

export async function generateMetadata({
                                           params,
                                       }: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const blog = getBlogBySlug(slug);

    if (!blog) {
        return { title: "Article Not Found" };
    }

    return {
        title: `${blog.title} | Team Blog`,
        description: blog.desc,
        alternates: { canonical: `/blog/${slug}` },
    };
}

async function BlogArticleContent({
                                      params,
                                  }: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const blog = getBlogBySlug(slug);

    if (!blog) {
        notFound();
    }

    return (
        <>
            <article className="blog-detail-article">
                <div className="detail-header">
                    <h1>{blog.title}</h1>

                    <div className="detail-author">
                        <Image
                            src={blog.profile}
                            alt={blog.name}
                            width={48}
                            height={48}
                            className="author-avatar"
                        />
                        <div className="author-meta">
                            <span className="author-name">{blog.name}</span>
                            <span className="author-divider">|</span>
                            <span className="author-date">{blog.date}</span>
                        </div>
                    </div>
                </div>

                <div className="detail-hero-image">
                    <Image
                        src={blog.header}
                        alt={blog.title}
                        width={1200}
                        height={600}
                    />
                </div>

                <div className="detail-body">
                    <p>{blog.content || blog.desc}</p>
                </div>
            </article>

            {/* Written By */}
            <section className="written-by-section">
                <Image
                    src={blog.profile}
                    alt={blog.name}
                    width={56}
                    height={56}
                    className="author-avatar"
                />
                <div className="written-by-info">
                    <span className="written-label">WRITTEN BY</span>
                    <h3 className="author-name">{blog.name}</h3>
                    <p className="author-bio">COO at Team. Author of the upcoming book on Team Management and Leadership.</p>
                </div>
            </section>

            <hr className="detail-divider" />

            {/* Comment */}
            <section className="comment-section">
                <h3>Join the conversation</h3>
                <div className="comment-input-box">
                    <Image
                        src="/my-profile.png"
                        alt="Your Profile"
                        width={48}
                        height={48}
                        className="author-avatar"
                    />
                    <textarea placeholder="Comments" rows={4} />
                </div>
            </section>
        </>
    );
}

export default function DynamicBlogPage({
                                            params,
                                        }: {
    params: Promise<{ slug: string }>;
}) {
    return (
        <>
            <Navbar />
            <main className="blog-detail-page">
                <div className="wrap-container">
                    <div className="content-container">

                        <Suspense fallback={<p>Loading article...</p>}>
                            <BlogArticleContent params={params} />
                        </Suspense>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
