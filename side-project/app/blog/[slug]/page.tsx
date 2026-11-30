import "./BlogDetail.css";
import { Suspense } from "react";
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
                    {/*<p>{blog.content || blog.desc}</p>*/}
                    <p>Administrators of Team Cloud organizations can export public data from their organization via the organization settings menu. The exports include all the data that appears in public streams, and can be used to migrate from Team Cloud to self-hosting Team. Note that exporting private data is a separate process that requires contacting Team Support.<br /><br />
                        Due to a bug in the public export code, exports of public data contained all uploaded files, even those from private messages and private streams. This may have allowed organization owners or administrators to extract uploaded files that they were not otherwise allowed to access. The content of non-public messages was never included in public exports.<br /><br />
                        This bug has existed since the public export feature was implemented in August 2019. We have deleted all existing Team Cloud exports from our servers, and will be making changes to auto-expire all exports after 7 days in the future. This bug was fixed for self-hosted users in the Team Server 5.4 release.<br /><br />
                        We have notified by email all administrators and users in non-deactivated Team Cloud organizations who may have been impacted by this bug. As many organizations have never exported their data, most Team Cloud users were not affected.<br /><br />
                        We would like to thank Antoine Benoist for bringing this issue to our attention.</p>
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
                    <p className="author-bio">
                        COO at Team. Author of the upcoming book on Team Management and Leadership.
                    </p>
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
