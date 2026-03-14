import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import SplitType from 'split-type';
import {
    Coffee,
    HeartPulse,
    LayoutGrid,
    UserCircle
} from "lucide-react";


gsap.registerPlugin(ScrollTrigger);

export default function HealthPlanSection() {
    const containerRef = useRef(null);
    const [activeId, setActiveId] = useState(null);
    const toggleSection = (id) => {
        setActiveId(activeId === id ? null : id);
    };

    useEffect(() => {
        const headings = document.querySelectorAll(".timeline-heading");
        headings.forEach((heading) => {
            const targetId = heading.dataset.target;
            const desc = document.getElementById(targetId);
            if (desc) {
                gsap.set(desc, { height: 0, opacity: 0, y: -20 });
                const tl = gsap.timeline({ paused: true });
                tl.to(desc, { height: "auto", opacity: 1, y: 0, duration: 0.6, ease: "power2.out" });
                heading.addEventListener("mouseenter", () => tl.play());
                heading.addEventListener("mouseleave", () => tl.reverse());
            }
        });
    }, []);

    useGSAP(() => {
        const mainTl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 80%",
                end: "bottom 40%",
                scrub: 1
            }
        });
        mainTl.fromTo('.line-seg-1', { scaleY: 0 }, { scaleY: 1, duration: 2, ease: "none", transformOrigin: "top" })
            .fromTo('.line-seg-2', { scaleY: 0 }, { scaleY: 1, duration: 0.3, ease: "none", transformOrigin: "top" })
            .fromTo('.line-seg-3', { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: "none", transformOrigin: "right" })
            .fromTo('.line-seg-4', { scaleY: 0 }, { scaleY: 1, duration: 0.3, ease: "none", transformOrigin: "top" })
            .fromTo('.line-seg-5', { scaleY: 0 }, { scaleY: 1, duration: 2, ease: "none", transformOrigin: "top" });

        const textElements = containerRef.current.querySelectorAll('.reveal-text');
        textElements.forEach((element) => {
            const split = new SplitType(element, { types: 'lines,words' });
            gsap.from(split.lines, {
                duration: 0.6,
                yPercent: 100,
                opacity: 0,
                stagger: 0.1,
                ease: "expo.out",
                scrollTrigger: {
                    trigger: element,
                    start: "top 90%",
                    toggleActions: "play none none reverse"
                }
            });
        });

        const horizontalLines = containerRef.current.querySelectorAll('.milestone-branch');
        horizontalLines.forEach((line) => {
            gsap.fromTo(line,
                { scaleX: 0 },
                {
                    scaleX: 1,
                    duration: 1,
                    ease: "expo.out",
                    scrollTrigger: {
                        trigger: line,
                        start: "top bottom-=30%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        });

        const images = containerRef.current.querySelectorAll('.reveal-image');
        images.forEach((img) => {
            gsap.fromTo(img,
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: img,
                        start: "top 80%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        });

    }, { scope: containerRef });

    const cards = [
        {
            icon: <Coffee className="w-6 h-6 text-white" />,
            title: "Free Working Session",
            description:
                "A 30-minute working session focused on a real technology or operational problem—no sales pitch, just practical clarity."
        },
        {
            icon: <HeartPulse className="w-6 h-6 text-white" />,
            title: "Health Plan IT & Claims Health Check",
            description:
                "Uncover hidden configuration gaps, data issues, and operational risk across systems and claims."
        },
        {
            icon: <LayoutGrid className="w-6 h-6 text-white" />,
            title: "CIO Operating System",
            description:
                "A structured 3–4 month assessment that stabilizes operations and creates a clear, executable technology roadmap."
        },
        {
            icon: <UserCircle className="w-6 h-6 text-white" />,
            title: "CIO as a Service",
            description:
                "Ongoing fractional CIO support providing executive-level technology leadership without a full-time commitment."
        }
    ];



    return (
        <section ref={containerRef} className="relative w-full h-full">
            <div className="relative w-full h-full hidden md:flex flex-col justify-center">
                <div className="relative w-full">
                    <div className="line-seg-1 absolute right-6 2xl:right-12 top-0 bottom-0 w-[2.5px] bg-[#455F8D] origin-top"></div>
                    <div className="max-w-7xl 2xl:max-w-[100rem] mx-auto w-full px-6">
                        <div className="relative w-full h-full mt-32">
                            <div className="mb-14">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                                    <span className="text-gray-400 text-lg uppercase tracking-wide">How I Help Today</span>
                                </div>
                                <h2 className="serif-font text-5xl md:text-6xl text-white leading-tight max-w-4xl">
                                    Your Healthcare CIO. <br /> Focused support for health plan technology leadership.
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 2xl:gap-12">
                                {cards.map((card, index) => (
                                    <div key={index} className="group p-8 border border-[#FFFFFF1F] bg-[#FFFFFF0A] transition-colors duration-300">
                                        <div className="w-14 h-14 rounded-full bg-[#FFFFFF1F] border border-[#FFFFFF33] flex items-center justify-center mb-8">
                                            {card.icon}
                                        </div>
                                        <h3 className="text-white text-xl font-semibold mb-4">{card.title}</h3>
                                        <p className="text-[#FFFFFF52] text-lg leading-[1.2]">{card.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="relative text-center text-4xl md:text-5xl serif-font text-white py-24 italic">
                    <div className="line-seg-4 absolute left-6 2xl:left-12 bottom-0 h-1/2 w-[2px] bg-[#455F8D] origin-top"></div>
                    <div className="line-seg-3 absolute top-1/2 left-6 2xl:left-12 right-6 2xl:right-12 h-[2px] bg-[#455F8D] origin-right"></div>
                    <div className="line-seg-2 absolute right-6 2xl:right-12 top-0 h-1/2 w-[2.5px] bg-[#455F8D] origin-top"></div>
                    <div className="relative z-30">
                        <h2 className="px-4 bg-[#0a2c69] inline-block">Milestones That Moved the <span className="not-italic font-sf font-medium">Needle</span></h2>
                    </div>
                </div>

                <div className="relative w-full px-6 2xl:px-12 pt-10 pb-24">
                    <div className="line-seg-5 absolute left-6 2xl:left-12 top-0 bottom-0 w-[2px] bg-[#455F8D] origin-top"></div>
                    <div className="relative flex flex-col gap-16">
                        <div className="relative flex flex-row gap-4 items-start justify-start">
                            <div className="milestone-branch origin-left w-12 md:w-32 lg:w-32 h-[2px] bg-[#455F8D]"></div>
                            <div className="flex flex-col -mt-[2%]">
                                <div className="flex flex-row items-center gap-10 mb-6 justify-center">
                                    <span className="text-lg text-white font-normal">2016</span>
                                    <h3 className="timeline-heading relative w-full serif-font text-4xl lg:text-5xl text-white cursor-pointer" data-target="desc-2016">
                                        Turned Around a Failing IT Organization.
                                    </h3>
                                </div>
                                <div className="timeline-desc overflow-hidden" id="desc-2016">
                                    <p className="text-[#FFFFFF80] text-lg lg:text-xl leading-[1.3] max-w-5xl ml-[8%] mt-8">
                                        Brian rebuilt trust, fixed critical outages, and created a predictable operating rhythm that transformed chaos into stability.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="relative flex flex-row gap-4 items-start justify-start mt-8">
                            <div className="milestone-branch origin-left w-12 md:w-32 lg:w-32 h-[2px] bg-[#455F8D]"></div>
                            <div className="flex flex-col -mt-[1%]">
                                <div className="flex flex-row items-start gap-10 mb-6 justify-start">
                                    <span className="text-lg text-white font-normal">2018</span>
                                    <div className="-mt-[1%]">
                                        <h3 className="timeline-heading relative w-full serif-font text-4xl lg:text-5xl text-white cursor-pointer" data-target="desc-2018">
                                            Delivered a Multi-Year Roadmap That Actually Shipped.
                                        </h3>
                                    </div>
                                </div>
                                <div className="timeline-desc overflow-hidden" id="desc-2018">
                                    <p className="text-[#FFFFFF80] text-lg lg:text-xl leading-[1.3] max-w-5xl ml-[8%] mt-8">
                                        He aligned leaders, eliminated duplicate efforts, and delivered roadmap milestones on schedule across teams.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="relative flex flex-row gap-4 items-start justify-start mt-8">
                            <div className="milestone-branch origin-left w-12 md:w-32 lg:w-32 h-[2px] bg-[#455F8D]"></div>
                            <div className="flex flex-col -mt-[1%]">
                                <div className="flex flex-row items-start gap-10 mb-6 justify-start">
                                    <span className="text-lg text-white font-normal">2020</span>
                                    <div className="-mt-[1%]">
                                        <h3 className="timeline-heading relative w-full serif-font text-4xl lg:text-5xl text-white cursor-pointer" data-target="desc-2020">
                                            Modernized Legacy Systems Without Disruption.
                                        </h3>
                                    </div>
                                </div>
                                <div className="timeline-desc overflow-hidden" id="desc-2020">
                                    <p className="text-[#FFFFFF80] text-lg lg:text-xl leading-[1.3] max-w-5xl ml-[8%] mt-8">
                                        Brian migrated aging platforms to a modern, scalable architecture while keeping daily operations fully uninterrupted.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="relative flex flex-row gap-4 items-start justify-start mt-8">
                            <div className="milestone-branch origin-left w-12 md:w-32 lg:w-32 h-[2px] bg-[#455F8D]"></div>
                            <div className="flex flex-col -mt-[1%]">
                                <div className="flex flex-row items-start gap-10 mb-6 justify-start">
                                    <span className="text-lg text-white font-normal">2022</span>
                                    <div className="-mt-[1%]">
                                        <h3 className="timeline-heading relative w-full serif-font text-4xl lg:text-5xl text-white cursor-pointer" data-target="desc-2022">
                                            Built a High-Performing, Human-Centered Tech Culture.
                                        </h3>
                                    </div>
                                </div>
                                <div className="timeline-desc overflow-hidden" id="desc-2022">
                                    <p className="text-[#FFFFFF80] text-lg lg:text-xl leading-[1.3] max-w-5xl ml-[8%] mt-8">
                                        Through coaching and transparency, he transformed fragmented groups into collaborative teams with shared accountability.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="relative w-full h-full flex md:hidden flex-col justify-center">
                <div className="relative w-full">
                    <div className="max-w-7xl 2xl:max-w-[100rem] mx-auto w-full px-6">
                        <div className="relative w-full h-full mt-32">
                            <div className="mb-14">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                                    <span className="text-gray-400 text-lg uppercase tracking-wide">How I Help Today</span>
                                </div>
                                <h2 className="serif-font text-4xl text-white leading-tight max-w-4xl">
                                    Your Healthcare CIO. Focused support for health plan technology leadership.
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 2xl:gap-12">
                                {cards.map((card, index) => (
                                    <div key={index} className="group p-8 border border-[#FFFFFF1F] bg-[#FFFFFF0A] transition-colors duration-300">
                                        <div className="w-14 h-14 rounded-full bg-[#FFFFFF1F] border border-[#FFFFFF33] flex items-center justify-center mb-8">
                                            {card.icon}
                                        </div>
                                        <h3 className="text-white text-xl font-semibold mb-4">{card.title}</h3>
                                        <p className="text-[#FFFFFF52] text-lg leading-[1.2]">{card.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="relative text-center text-4xl md:text-5xl serif-font text-white py-24 italic">
                    <div className="line-seg-4 absolute left-6 2xl:left-12 bottom-0 h-1/2 w-[2px] bg-[#455F8D] origin-top"></div>
                    <div className="line-seg-3 absolute top-1/2 left-6 2xl:left-12 right-6 2xl:right-12 h-[2px] bg-[#455F8D] origin-right"></div>
                    <div className="relative z-30">
                        <h2 className="px-4 bg-[#0a2c69] inline-block">Milestones That Moved the <span className="not-italic font-sf font-medium">Needle</span></h2>
                    </div>
                </div>

                <div className="relative w-full px-6 2xl:px-12 pt-10 pb-24">
                    <div className="line-seg-5 absolute left-6 2xl:left-12 top-0 bottom-0 w-[2px] bg-[#455F8D] origin-top"></div>
                    <div className="relative flex flex-col gap-16">
                        <div className="relative flex flex-row gap-4 items-start justify-start">
                            <div className="milestone-branch origin-left w-12 md:w-32 lg:w-32 h-[2px] bg-[#455F8D]"></div>
                            <div className="flex flex-col -mt-[2%]">
                                <div className="flex flex-row items-start gap-10 mb-6 justify-start">
                                    <span className="text-lg text-white font-normal">2016</span>
                                    <h3
                                        className="timeline-heading relative w-full serif-font text-xl text-white cursor-pointer select-none"
                                        onClick={() => toggleSection('desc-2016')}
                                    >
                                        Turned Around a Failing IT Organization.
                                    </h3>
                                </div>
                                <div
                                    className={`timeline-desc overflow-hidden transition-all duration-500 ease-in-out ${activeId === 'desc-2016' ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                                        }`}
                                    id="desc-2016"
                                >
                                    <p className="text-[#FFFFFF80] text-md leading-[1.3] max-w-5xl ml-[8%]">
                                        Brian rebuilt trust, fixed critical outages, and created a predictable operating rhythm that transformed chaos into stability.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="relative flex flex-row gap-4 items-start justify-start">
                            <div className="milestone-branch origin-left w-12 md:w-32 lg:w-32 h-[2px] bg-[#455F8D]"></div>
                            <div className="flex flex-col -mt-[1%]">
                                <div className="flex flex-row items-start gap-10 mb-6 justify-start">
                                    <span className="text-lg text-white font-normal">2018</span>
                                    <div className="-mt-[1%]">
                                        <h3
                                            className="timeline-heading relative w-full serif-font text-xl text-white cursor-pointer select-none"
                                            onClick={() => toggleSection('desc-2018')}
                                        >
                                            Delivered a Multi-Year Roadmap That Actually Shipped.
                                        </h3>
                                    </div>
                                </div>
                                <div
                                    className={`timeline-desc overflow-hidden transition-all duration-500 ease-in-out ${activeId === 'desc-2018' ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                                        }`}
                                    id="desc-2018"
                                >
                                    <p className="text-[#FFFFFF80] text-md leading-[1.3] max-w-5xl ml-[8%]">
                                        He aligned leaders, eliminated duplicate efforts, and delivered roadmap milestones on schedule across teams.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="relative flex flex-row gap-4 items-start justify-start">
                            <div className="milestone-branch origin-left w-12 md:w-32 lg:w-32 h-[2px] bg-[#455F8D]"></div>
                            <div className="flex flex-col -mt-[1%]">
                                <div className="flex flex-row items-start gap-10 mb-6 justify-start">
                                    <span className="text-lg text-white font-normal">2020</span>
                                    <div className="">
                                        <h3
                                            className="timeline-heading relative w-full serif-font text-xl text-white cursor-pointer select-none"
                                            onClick={() => toggleSection('desc-2020')}
                                        >
                                            Modernized Legacy Systems Without Disruption.
                                        </h3>
                                    </div>
                                </div>
                                <div
                                    className={`timeline-desc overflow-hidden transition-all duration-500 ease-in-out ${activeId === 'desc-2020' ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                                        }`}
                                    id="desc-2020"
                                >
                                    <p className="text-[#FFFFFF80] text-md leading-[1.3] max-w-5xl ml-[8%]">
                                        Brian migrated aging platforms to a modern, scalable architecture while keeping daily operations fully uninterrupted.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="relative flex flex-row gap-4 items-start justify-start">
                            <div className="milestone-branch origin-left w-12 md:w-32 lg:w-32 h-[2px] bg-[#455F8D]"></div>
                            <div className="flex flex-col -mt-[4%]">
                                <div className="flex flex-row items-start gap-10 mb-6 justify-start">
                                    <span className="text-lg text-white font-normal">2022</span>
                                    <div className="">
                                        <h3
                                            className="timeline-heading relative w-full serif-font text-xl text-white cursor-pointer select-none"
                                            onClick={() => toggleSection('desc-2022')}
                                        >
                                            Built a High-Performing, Human-Centered Tech Culture.
                                        </h3>
                                    </div>
                                </div>
                                <div
                                    className={`timeline-desc overflow-hidden transition-all duration-500 ease-in-out ${activeId === 'desc-2022' ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                                        }`}
                                    id="desc-2022"
                                >
                                    <p className="text-[#FFFFFF80] text-md leading-[1.3] max-w-5xl ml-[8%]">
                                        Through coaching and transparency, he transformed fragmented groups into collaborative teams with shared accountability.
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}