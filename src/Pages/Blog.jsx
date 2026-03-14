import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';
import Footer from '../Core/Footer';
import Navbar from '../Core/Navbar';
import SEOTags from '../Components/SEO/SEOTags';
import HiddenSemanticBlock from '../Components/SEO/HiddenSemanticBlock';

const CustomOldInstagramIcon = ({ className }) => (
    <svg width="46" height="45" viewBox="0 0 46 45" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <g filter="url(#filter0_d_261_169)">
            <path opacity="0.2" d="M35 6V28C35 28.2652 34.8946 28.5196 34.7071 28.7071C34.5196 28.8946 34.2652 29 34 29H12C11.7348 29 11.4804 28.8946 11.2929 28.7071C11.1054 28.5196 11 28.2652 11 28V6C11 5.73478 11.1054 5.48043 11.2929 5.29289C11.4804 5.10536 11.7348 5 12 5H34C34.2652 5 34.5196 5.10536 34.7071 5.29289C34.8946 5.48043 35 5.73478 35 6Z" fill="#4CA8FF" style={{ fill: "#4CA8FF", fillOpacity: 1 }} />
            <path d="M34 4H12C11.4696 4 10.9609 4.21071 10.5858 4.58579C10.2107 4.96086 10 5.46957 10 6V28C10 28.5304 10.2107 29.0391 10.5858 29.4142C10.9609 29.7893 11.4696 30 12 30H34C34.5304 30 35.0391 29.7893 35.4142 29.4142C35.7893 29.0391 36 28.5304 36 28V6C36 5.46957 35.7893 4.96086 35.4142 4.58579C35.0391 4.21071 34.5304 4 34 4ZM34 28H12V6H34V28ZM19 15V23C19 23.2652 18.8946 23.5196 18.7071 23.7071C18.5196 23.8946 18.2652 24 18 24C17.7348 24 17.4804 23.8946 17.2929 23.7071C17.1054 23.5196 17 23.2652 17 23V15C17 14.7348 17.1054 14.4804 17.2929 14.2929C17.4804 14.1054 17.7348 14 18 14C18.2652 14 18.5196 14.1054 18.7071 14.2929C18.8946 14.4804 19 14.7348 19 15ZM30 18.5V23C30 23.2652 29.8946 23.5196 29.7071 23.7071C29.5196 23.8946 29.2652 24 29 24C28.7348 24 28.4804 23.8946 28.2929 23.7071C28.1054 23.5196 28 23.2652 28 23V18.5C28 17.837 27.7366 17.2011 27.2678 16.7322C26.7989 16.2634 26.163 16 25.5 16C24.837 16 24.2011 16.2634 23.7322 16.7322C23.2634 17.2011 23 17.837 23 18.5V23C23 23.2652 22.8946 23.5196 22.7071 23.7071C22.5196 23.8946 22.2652 24 22 24C21.7348 24 21.4804 23.8946 21.2929 23.7071C21.1054 23.5196 21 23.2652 21 23V15C21.0012 14.7551 21.0923 14.5191 21.256 14.3369C21.4197 14.1546 21.6446 14.0388 21.888 14.0114C22.1314 13.9839 22.3764 14.0468 22.5765 14.188C22.7767 14.3292 22.918 14.539 22.9738 14.7775C23.6502 14.3186 24.4389 14.0526 25.2552 14.0081C26.0714 13.9637 26.8844 14.1424 27.6067 14.5251C28.329 14.9078 28.9335 15.48 29.3551 16.1803C29.7768 16.8806 29.9997 17.6825 30 18.5ZM19.5 11.5C19.5 11.7967 19.412 12.0867 19.2472 12.3334C19.0824 12.58 18.8481 12.7723 18.574 12.8858C18.2999 12.9994 17.9983 13.0291 17.7074 12.9712C17.4164 12.9133 17.1491 12.7704 16.9393 12.5607C16.7296 12.3509 16.5867 12.0836 16.5288 11.7926C16.4709 11.5017 16.5006 11.2001 16.6142 10.926C16.7277 10.6519 16.92 10.4176 17.1666 10.2528C17.4133 10.088 17.7033 10 18 10C18.3978 10 18.7794 10.158 19.0607 10.4393C19.342 10.7206 19.5 11.1022 19.5 11.5Z" fill="#4CA8FF" style={{ fill: "#4CA8FF", fillOpacity: 1 }} />
        </g>
        <defs>
            <filter id="filter0_d_261_169" x="-2.375" y="-2.75" width="50.75" height="50.75" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                <feOffset dy="5.625" />
                <feGaussianBlur stdDeviation="4.6875" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.419608 0 0 0 0 0.662745 0 0 0 0 0.937255 0 0 0 0.14 0" />
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_261_169" />
                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_261_169" result="shape" />
            </filter>
        </defs>
    </svg>
);

const Blog = () => {
    const featuredPost = {
        ...blogPosts[0],
        tag: "Latest Insight"
    };



    const blogSchema = {
        "@context": "https://schema.org",
        "@type": "Blog",
        "name": "Wendigo Advisors Healthcare IT Blog",
        "url": "https://yourhealthcarecio.com/blog",
        "author": {
            "@type": "Person",
            "@id": "https://yourhealthcarecio.com/#person"
        }
    };

    return (
        <>
            <SEOTags
                title="Healthcare CIO Insights & Blog | Brian W Damiani | Your Healthcare CIO"
                description="Read the latest insights on health plan IT leadership, payer technology strategy, and fractional CIO best practices from Brian W Damiani."
                canonicalUrl="/blog"
                schemas={[blogSchema]}
            />
            <HiddenSemanticBlock
                texts={[
                    "Discover articles on healthcare IT leadership, fractional CIO advisory services, payer IT modernization, and health plan technology strategy."
                ]}
            />
            <Navbar />
            <div className="min-h-screen pt-24 md:pt-32 pb-12 md:pb-10 bg-[#0A2C69]"
                style={{
                    background: "linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 10%, #0A2C69 60%, #0A2C69 100%)"
                }}
            >
                <div className="max-w-7xl mx-auto px-6 md:px-10">

                    {/* --- HERO SECTION (RESTORED) --- */}
                    <header className="mb-20 mt-5 lg:mt-0">
                        <div className="flex justify-center mb-8">
                            <span className="bg-[#0A2C69]/10 backdrop-blur-sm text-[#0A2C69] px-6 py-2 rounded-full text-sm font-medium border border-[#0A2C69]/20">
                                Founded on Trust & Measurable Results
                            </span>
                        </div>

                        <div className="text-center mb-16">
                            <h1 className="text-4xl md:text-6xl font-bold text-[#0A2C69] mb-6">
                                <span className="font-sans text-[#0A2C69]/40 font-normal mr-2">Insights &</span>
                                <span className="font-serif italic font-normal">Resources.</span>
                            </h1>
                            <p className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto">
                                Practical wisdom and industry-leading strategy to help your business stay lean and scale fast.
                            </p>
                        </div>

                        {/* Featured Post */}
                        <Link to={`/blog/${featuredPost.slug}`} title={`Read Featured Post: ${featuredPost.title}`} aria-label={`Read Featured Post: ${featuredPost.title}`} className="block bg-white rounded-2xl shadow-2xl overflow-hidden max-w-7xl mx-auto border border-slate-100 group transition-all hover:shadow-blue-500/10">
                            <div className="grid md:grid-cols-2">
                                <div className="p-8 md:p-12 flex flex-col justify-between">
                                    <div>
                                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 block">
                                            {featuredPost.tag}
                                        </span>
                                        <h2 className="text-3xl lg:text-4xl font-bold text-[#0A2C69] mb-6 leading-tight group-hover:text-[#0080FF] transition-colors">
                                            {featuredPost.title}
                                        </h2>
                                        <p className="text-slate-600 text-base lg:text-lg leading-relaxed mb-8 line-clamp-3">
                                            {featuredPost.excerpt}
                                        </p>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3 text-sm text-slate-500 font-medium">
                                            <span className="text-slate-900 font-bold">By {featuredPost.author}</span>

                                        </div>
                                        <div className="p-3 bg-slate-50 rounded-full text-slate-900 group-hover:bg-[#0080FF] group-hover:text-white transition-all">
                                            <ArrowUpRight size={24} />
                                        </div>
                                    </div>
                                </div>
                                <div className="h-64 md:h-auto overflow-hidden">
                                    <img src={featuredPost.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="feature" />
                                </div>
                            </div>
                        </Link>
                    </header>

                    {/* --- NEWSLETTER SECTION (RESTORED) --- */}
                    <section className="mb-24 px-4 sm:px-0">
                        <div className=" py-12 px-6">
                            <div className="max-w-7xl mx-auto border-b border-gray-200">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                                    {/* Left Column: Newsletter Subscription */}
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                            Subscribe to Our Newsletter for daily Insight
                                        </h3>
                                        <div className="flex flex-row items-stretch rounded-lg overflow-hidden mt-6 shadow-md w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl mx-auto">
                                            <input
                                                type="email"
                                                placeholder="Enter Your Email"
                                                className="flex-1 px-4 py-3 bg-blue-50/50 border border-blue-200 text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-300"
                                                style={{
                                                    background: "linear-gradient(90deg, #f0f8ff, #f8f8f8)",
                                                    borderRight: "none",
                                                    borderRadius: "0.5rem 0 0 0.5rem",
                                                    minWidth: "0",
                                                }}
                                            />
                                            <a
                                                href="https://calendly.com/colin-finserve360/profit-recovery-audit"
                                                className="flex-shrink-0"
                                            >
                                                <button
                                                    className="px-4 py-3 text-white font-semibold transition-all duration-300 flex justify-center items-center"
                                                    style={{
                                                        width: "120px",
                                                        height: "51px",
                                                        background:
                                                            "linear-gradient(271.48deg, #01ABFF -1.21%, #00D5B6 115.6%), linear-gradient(0deg, #1B96F2, #1B96F2)",
                                                        boxShadow: "0px 6px 20px rgba(0, 0, 0, 0.1)",
                                                        borderRadius: "0 0.5rem 0.5rem 0",
                                                    }}
                                                >
                                                    Join Now
                                                </button>
                                            </a>
                                        </div>

                                    </div>

                                    {/* Right Column: Follow Us */}
                                    <div className="lg:border-l pb-6 lg:border-gray-200 lg:pl-8 flex flex-col justify-start">
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                                            Follow Us
                                        </h3>
                                        <p className="text-white mb-4">
                                            Get the latest News & Inspiration
                                        </p>
                                        <div className="flex space-x-3">
                                            <a
                                                href="https://www.linkedin.com/company/finserve360/"
                                                aria-label="Follow us on LinkedIn"
                                                className="w-11 h-11 flex items-center justify-center transition-transform duration-200 hover:scale-105"
                                            >
                                                <CustomOldInstagramIcon className="w-full h-full" />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>


                    {/* --- BLOG GRID (Matching Image exactly - No Spacing on 3 sides) --- */}
                    <section className="pb-20">
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                            {blogPosts.map((post, index) => (
                                <Link
                                    to={`/blog/${post.slug}`}
                                    title={`Read Article: ${post.title}`}
                                    aria-label={`Read Article: ${post.title}`}
                                    key={index}
                                    className="bg-white backdrop-blur-md rounded-2xl overflow-hidden shadow-xl border border-blue-200/40 flex flex-col group transition-all duration-500 hover:-translate-y-4"
                                >
                                    {/* Image Section: Exactly like image - NO spacing on top, left, right */}
                                    <div className="h-64 md:h-72 overflow-hidden">
                                        <img
                                            src={post.image}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                            alt={post.title}
                                        />
                                    </div>

                                    {/* Content Section */}
                                    <div className="p-5 flex flex-col flex-1">
                                        <h3 className="text-[20px] font-bold text-[#0A2C69] mb-6 leading-[1.3] group-hover:text-[#0080FF] transition-colors">
                                            {post.title}
                                        </h3>

                                        <div className="pt-4 border-t border-blue-200/30 flex items-end justify-between">
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-1.5 text-sm">
                                                    <span className="text-gray-500">By</span>
                                                    <span className="text-gray-900 font-bold">{post.author}</span>
                                                </div>
                                                <div className="text-gray-400 text-sm">
                                                    {post.date}
                                                </div>
                                            </div>
                                            <ArrowUpRight
                                                size={24}
                                                className="text-gray-800 group-hover:text-[#0080FF]"
                                                strokeWidth={2}
                                            />
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default Blog;