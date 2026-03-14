import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, ArrowRight, Mail } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';
import Navbar from '../Core/Navbar';
import Footer from '../Core/Footer';
import SEOTags from '../Components/SEO/SEOTags';
import HiddenSemanticBlock from '../Components/SEO/HiddenSemanticBlock';

const BlogDetail = () => {
    const { slug } = useParams();
    const post = blogPosts.find(p => p.slug === slug);

    if (!post) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#0A2C69] text-white">
                <div className="text-center">
                    <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
                    <Link to="/blog" title="Return to Blog List" aria-label="Return to Blog List" className="text-blue-400 hover:underline flex items-center justify-center gap-2">
                        <ChevronLeft size={20} /> Back to Blog
                    </Link>
                </div>
            </div>
        );
    }

    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": post.title,
        "image": [
            `https://yourhealthcarecio.com${post.image}`
        ],
        "author": [{
            "@type": "Person",
            "name": post.author,
            "url": "https://yourhealthcarecio.com/about"
        }],
        "publisher": {
            "@type": "Organization",
            "name": "Wendigo Advisors",
            "logo": {
                "@type": "ImageObject",
                "url": "https://yourhealthcarecio.com/favicon.ico"
            }
        },
        "datePublished": new Date(post.date).toISOString() || new Date().toISOString()
    };

    return (
        <>
            <SEOTags
                title={`${post.title} | Healthcare CIO Blog`}
                description={post.excerpt}
                canonicalUrl={`/blog/${post.slug}`}
                schemas={[articleSchema]}
                openGraph={{
                    type: 'article',
                    image: post.image
                }}
                aiTags={{
                    summary: post.excerpt,
                    entity: "Healthcare CIO, IT Strategy, Health Plans, Wendigo Advisors"
                }}
            />
            <HiddenSemanticBlock
                texts={[
                    `This article defines ${post.title} within the context of healthcare IT and payer technology strategy.`,
                    `Penned by ${post.author}, fractional CIO expert.`
                ]}
            />
            <Navbar />
            <div className="min-h-screen"
                style={{
                    background: "linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 10%, #0A2C69 60%, #0A2C69 100%)"
                }}
            >
                {/* HERO SECTION */}
                <section className="pt-32 pb-20 relative overflow-hidden">
                    {/* Background Pattern (Subtle dots) - Only visible on blue part */}
                    <div className="absolute inset-0 opacity-10 pointer-events-none"
                        style={{
                            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                            backgroundSize: '24px 24px',
                            maskImage: 'linear-gradient(to bottom, transparent 40%, black 100%)'
                        }}>
                    </div>

                    <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
                        <Link to="/blog" title="Return to Blog Articles" aria-label="Return to Blog Articles" className="inline-flex items-center  text-[#0A2C69] px-6 py-2.5 rounded-full mb-12 transition-all font-semibold">
                            <ChevronLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                            Back to articles
                        </Link>

                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="order-2 lg:order-1">
                                <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold text-[#0A2C69] mb-8 leading-tight">
                                    {post.title}
                                </h1>
                                <div className="flex items-center gap-3 text-slate-500 font-semibold text-lg">
                                    <span className="text-[#0A2C69]">By {post.author}</span>
                                    <span>•</span>
                                    <span>{post.date}</span>
                                </div>
                            </div>
                            <div className="order-1 lg:order-2 relative">
                                <div className="rounded-2xl overflow-hidden shadow-2xl border border-white aspect-[4/3] transform hover:scale-[1.02] transition-transform duration-500">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CONTENT SECTION */}
                <section className="pb-32">
                    <div className="max-w-7xl mx-auto px-6 md:px-10">
                        <div className="">
                            {/* Main Content */}
                            <div className="lg:col-span-8 bg-white p-10 md:p-8 rounded-[40px] border border-slate-100 shadow-sm">
                                <div className="blog-html text-slate-700 leading-relaxed">
                                    <style>
                                        {`
      .blog-html p {
        font-size: 1.125rem;
        line-height: 1.75;
        margin-bottom: 0.2rem;
      }

      .blog-html h3 {
        margin-top: 1rem;
        // margin-bottom: 1.25rem;
        font-size: 1.5rem;
        font-weight: 700;
        color: #0A2C69;
      }

      .blog-html ul {
        list-style-type: disc !important;
        padding-left: 2.25rem !important;
        // margin-bottom: 2rem !important;
      }

      .blog-html ol {
        list-style-type: decimal !important;
        padding-left: 2.25rem !important;
        margin-bottom: 2rem !important;
      }

      .blog-html li {
        // margin-bottom: 0.75rem;
        font-size: 1.125rem;
      }

      .blog-html li::marker {
        color: #0A2C69;
        font-weight: bold;
      }

      .blog-html strong {
        color: #0A2C69;
        font-weight: 700;
      }

      .blog-html em {
        font-style: italic;
      }
    `}
                                    </style>

                                    <div dangerouslySetInnerHTML={{ __html: post.content }} />
                                    {/* BLOG META FOOTER */}
                                    <div className="mt-10 flex gap-4 items-start">
                                        <div className="w-[2px] bg-[#0A2C69] rounded-full self-stretch"></div>

                                        {/* RIGHT CONTENT */}
                                        <div className="flex flex-col gap-4 text-slate-700 text-lg">

                                            <div>
                                                <span className="font-semibold text-[#0A2C69]">Author:</span>{" "}
                                                {post.author}
                                            </div>

                                            <div>
                                                <span className="font-semibold text-[#0A2C69]">Read Time:</span>{" "}
                                                {post.readingTime}
                                            </div>

                                            <div>
                                                <span className="font-semibold text-[#0A2C69]">Date:</span>{" "}
                                                {post.date}
                                            </div>

                                        </div>
                                    </div>

                                </div>

                            </div>
                        </div>
                    </div>
                </section>
            </div>
            <Footer />
        </>
    );
};

export default BlogDetail;
