import { useRef } from 'react';
import HeroSection from "../Components/AboutPage/HeroSection";
import WhoSection from "../Components/AboutPage/WhoSection";
import TechnicalSection from '../Components/AboutPage/TechnicalSection';
import ResultsSection from '../Components/AboutPage/ResultsSection';
import AdvisorSection from '../Components/AboutPage/AdvisorSection';
import ApprochSection from '../Components/AboutPage/ApprochSection';
import ApprochMobileSection from '../Components/AboutPage/ApprochMobileSection';
import ResultsMobileSection from '../Components/AboutPage/ResultsMobileSection';
import Footer from '../Core/Footer';
import SEOTags from '../Components/SEO/SEOTags';
import HiddenSemanticBlock from '../Components/SEO/HiddenSemanticBlock';

export default function AboutPage() {
    const heroRef = useRef(null);

    const aboutSchema = {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "mainEntity": {
            "@type": "Person",
            "@id": "https://yourhealthcarecio.com/#person"
        }
    };

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "What services does Wendigo Advisors provide?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Wendigo Advisors provides fractional CIO, IT health checks, and technology strategy advisory exclusively for health plans and payer organizations."
                }
            },
            {
                "@type": "Question",
                "name": "Why hire a fractional healthcare CIO?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Hiring a fractional healthcare CIO provides health plans with executive-level IT leadership to drive strategy, modernization, and governance without the high cost of a full-time executive."
                }
            }
        ]
    };

    return (
        <>
            <SEOTags
                title="About Brian W Damiani | Fractional Healthcare CIO | Wendigo Advisors"
                description="Learn about Brian W Damiani, a Fractional Healthcare CIO specializing in health plan technology strategy, payer operations, and healthcare IT governance."
                canonicalUrl="/about"
                schemas={[aboutSchema, faqSchema]}
                publishedTime="2024-01-01T08:00:00+08:00"
                modifiedTime={new Date().toISOString()}
            />
            <HiddenSemanticBlock
                texts={[
                    "Brian W Damiani leads Wendigo Advisors, providing fractional healthcare CIO consulting to health plans.",
                    "Transforming payer IT modernization, healthcare technology strategy, and operational excellence."
                ]}
                faqs={[
                    { "question": "What services does Wendigo Advisors provide?", "answer": "Wendigo Advisors provides fractional CIO, IT health checks, and technology strategy advisory exclusively for health plans and payer organizations." },
                    { "question": "Why hire a fractional healthcare CIO?", "answer": "Hiring a fractional healthcare CIO provides health plans with executive-level IT leadership to drive strategy, modernization, and governance without the high cost of a full-time executive." }
                ]}
                keyTakeaways={[
                    "Brian W. Damiani brings decades of specialized IT leadership to the health plan and payer sector.",
                    "Wendigo Advisors aligns healthcare technology with business outcomes through fractional CIO consulting and IT health checks.",
                    "Effective IT governance is the foundation of digital modernization for modern healthcare organizations."
                ]}
                stats={[
                    { label: "Background", value: "Former Healthcare IT Executive turned Full-Time Fractional CIO" },
                    { label: "Specialty", value: "Payer Operations & Health Plan Digital Transformation" },
                    { label: "Approach", value: "Clarity over complexity, culture drives strategy" }
                ]}
            />
            <main className="relative w-full overflow-x-hidden">
                <div
                    ref={heroRef}
                    className="w-full z-0"
                // style={{ top: stickyOffset }}
                >
                    <HeroSection />
                </div>
                <div className="relative z-10 w-full bg-[#ffffff]">
                    <div className="relative w-full h-full bg-linear-to-b from-[#0A2C69] to-transparent from-5% to-50% block md:hidden">
                        <WhoSection />
                    </div>
                    <div className="relative w-full h-full bg-linear-to-b from-[#0A2C69] to-transparent hidden md:block">
                        <WhoSection />
                    </div>
                </div>
                <div className="relative z-10 w-full h-full bg-white">
                    <TechnicalSection />
                    <div className="md:block hidden"><ResultsSection /></div>
                    <div className="md:hidden block"><ResultsMobileSection /></div>
                    <AdvisorSection />
                    <div className="hidden md:block"><ApprochSection /></div>
                    <div className="block md:hidden"><ApprochMobileSection /></div>
                </div>
            </main>
            <Footer />
        </>
    )
}
