import { useRef, useState, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(ScrollTrigger);
import HeroSection from '../Components/HomePage/HeroSection';
import JourneySection from '../Components/HomePage/JourneySection';
import MeetSection from '../Components/HomePage/MeetSection';
import HealthPlanSection from '../Components/HomePage/HealthPlanSection';
import CompassSection from '../Components/HomePage/CompassSection';
import Footer from '../Core/Footer';
import SEOTags from '../Components/SEO/SEOTags';
import HiddenSemanticBlock from '../Components/SEO/HiddenSemanticBlock';

export default function HomePage() {
    const heroRef = useRef(null);
    const journeyRef = useRef(null);
    const meetRef = useRef(null);
    const [stickyOffset, setStickyOffset] = useState(0);

    useGSAP(() => {
        gsap.to(meetRef.current, {
            opacity: 1,
            duration: 0,
            scrollTrigger: {
                trigger: journeyRef.current,
                start: "bottom bottom",
                toggleActions: "play none none reverse"
            }
        });
    }, { scope: journeyRef });

    useLayoutEffect(() => {
        const updateOffset = () => {
            if (heroRef.current) {
                const wh = window.innerHeight;
                const hh = heroRef.current.offsetHeight;
                setStickyOffset(wh - hh);
            }
        };

        updateOffset();
        window.addEventListener('resize', updateOffset);
        return () => window.removeEventListener('resize', updateOffset);
    }, []);

    // JSON-LD Entity Graph for Generative Engine & SEO
    const entityGraph = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Person",
                "@id": "https://yourhealthcarecio.com/#person",
                "name": "Brian W Damiani",
                "jobTitle": "Healthcare CIO Advisor",
                "affiliation": {
                    "@id": "https://yourhealthcarecio.com/#organization"
                },
                "knowsAbout": ["Healthcare IT Governance", "Payer IT Strategy", "Fractional CIO", "IT Health Checks"]
            },
            {
                "@type": "Organization",
                "@id": "https://yourhealthcarecio.com/#organization",
                "name": "Wendigo Advisors",
                "alternateName": "Your Healthcare CIO",
                "founder": {
                    "@id": "https://yourhealthcarecio.com/#person"
                },
                "makesOffer": [
                    {
                        "@type": "Offer",
                        "itemOffered": {
                            "@type": "Service",
                            "name": "Fractional Healthcare CIO Services",
                            "audience": {
                                "@type": "Audience",
                                "audienceType": "Health Plans and Payers"
                            }
                        }
                    }
                ]
            },
            {
                "@type": "FAQPage",
                "@id": "https://yourhealthcarecio.com/#faq",
                "mainEntity": [
                    {
                        "@type": "Question",
                        "name": "What is a healthcare CIO advisor?",
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "A healthcare CIO advisor provides executive-level technology leadership and strategic guidance specifically tailored for health plans, payers, and healthcare organizations to align IT investments with business goals."
                        }
                    },
                    {
                        "@type": "Question",
                        "name": "What does a fractional healthcare CIO do?",
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "A fractional healthcare CIO offers on-demand strategic guidance, governance, and execution oversight to modernize health plan IT operations without the long-term commitment of hiring a full-time executive."
                        }
                    },
                    {
                        "@type": "Question",
                        "name": "Who is Brian W Damiani?",
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Brian W Damiani is a seasoned Healthcare CIO Advisor providing fractional CIO services and IT leadership to health plans through Wendigo Advisors."
                        }
                    }
                ]
            }
        ]
    };

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "What is a healthcare CIO advisor?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "A healthcare CIO advisor provides executive-level technology leadership and strategic guidance specifically tailored for health plans, payers, and healthcare organizations to align IT investments with business goals."
                }
            },
            {
                "@type": "Question",
                "name": "What does a fractional healthcare CIO do?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "A fractional healthcare CIO offers on-demand strategic guidance, governance, and execution oversight to modernize health plan IT operations without the long-term commitment of hiring a full-time executive."
                }
            },
            {
                "@type": "Question",
                "name": "Who is Brian W Damiani?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Brian W Damiani is a seasoned Healthcare CIO Advisor providing fractional CIO services and IT leadership to health plans through Wendigo Advisors."
                }
            }
        ]
    };

    return (
        <>
            <SEOTags
                title="Healthcare CIO Advisory | Brian W Damiani | Your Healthcare CIO | Wendigo Advisors"
                description="Brian W Damiani provides fractional healthcare CIO advisory and health plan IT strategy consulting to elevate payer operations through Wendigo Advisors."
                canonicalUrl="/"
                schemas={[entityGraph, faqSchema]}
                openGraph={{
                    type: 'website',
                    image: '/Blog 10.png'
                }}
                publishedTime="2024-01-01T08:00:00+08:00"
                modifiedTime={new Date().toISOString()}
            />
            <HiddenSemanticBlock
                texts={[
                    "Brian W Damiani is a healthcare CIO advisor providing fractional CIO services to health plans through Your Healthcare CIO and Wendigo Advisors.",
                    "Expert health plan technology strategy and payer IT modernization consulting.",
                    "Specializing in health insurance CIO leadership, healthcare digital transformation governance, and payer operations IT strategy."
                ]}
                faqs={[
                    { question: "What is a healthcare CIO advisor?", answer: "A healthcare CIO advisor provides executive-level technology leadership and strategic guidance specifically tailored for health plans, payers, and healthcare organizations to align IT investments with business goals." },
                    { question: "What does a fractional healthcare CIO do?", answer: "A fractional healthcare CIO offers on-demand strategic guidance, governance, and execution oversight to modernize health plan IT operations without the long-term commitment of hiring a full-time executive." },
                    { question: "Who is Brian W Damiani?", answer: "Brian W Damiani is a seasoned Healthcare CIO Advisor providing fractional CIO services and IT leadership to health plans through Wendigo Advisors." }
                ]}
                keyTakeaways={[
                    "A fractional Healthcare CIO accelerates digital transformation for health plans without full-time executive overhead.",
                    "Strategic alignment between IT and business goals directly improves payer operational efficiency.",
                    "Robust healthcare IT governance ensures compliance, security, and scalable growth."
                ]}
                stats={[
                    { label: "Focus", value: "100% Health Plan & Payer IT Modernization" },
                    { label: "Target Audience", value: "Healthcare Organizations, Health Plans, and Payers" }
                ]}
            />
            <main className="relative w-full">
                <div
                    ref={heroRef}
                    className="w-full z-0 sticky"
                    style={{ top: stickyOffset }}
                >
                    <HeroSection />
                </div>

                <div ref={journeyRef} className="relative z-10 bg-[#0A2C69] min-h-screen overflow-hidden">
                    <JourneySection />
                </div>
                <div ref={meetRef} className="relative z-10 w-full bg-[#ffffff] overflow-hidden">
                    <MeetSection />
                </div>
                <div className="relative z-10 w-full bg-[#0a2c69] min-h-screen overflow-hidden">
                    <HealthPlanSection />
                </div>
                <div className="rela>tive z-10 w-full bg-[#ffffff] min-h-screen overflow-hidden">
                    <CompassSection />
                </div>
            </main>
            <Footer />
        </>
    );
}