import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import SplitType from 'split-type';
import Navbar from '../../Core/Navbar';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {

    const containerRef = useRef(null);
    const headingRef = useRef(null);
    const pillRef = useRef(null);

    useGSAP(() => {
        gsap.set(['.chat-row-1', '.chat-row-2', '.chat-row-3'], {
            height: 0,
            marginTop: 0,
            opacity: 0,
        });

        gsap.set(['.chat-row-1 .bubble', '.chat-row-2 .bubble', '.chat-row-3 .bubble'], {
            scale: 0.8,
            opacity: 0
        });
        const split = new SplitType(headingRef.current, { types: 'lines,words' });

        const loadTl = gsap.timeline({ delay: 0.2 });
        loadTl.from(pillRef.current, {
            y: -30,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        })
            .from(split.words, {
                y: 30,
                opacity: 0,
                stagger: 0.05,
                duration: 0.8,
                ease: "power3.out"
            }, "-=0.6");


        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "+=1500",
                pin: true,
                scrub: 0.5,
            }
        });

        tl.to('.chat-row-1', { height: "auto", marginTop: "1rem", opacity: 1, duration: 1, ease: "power1.inOut" })
            .to('.chat-row-1 .bubble', { scale: 1, opacity: 1, duration: 1, ease: "power1.out" }, "<");

        tl.to('.chat-row-2', { height: "auto", marginTop: "1rem", opacity: 1, duration: 1, ease: "power1.inOut" }, "+=0.1")
            .to('.chat-row-2 .bubble', { scale: 1, opacity: 1, duration: 1, ease: "power1.out" }, "<");

        tl.to('.chat-row-3', { height: "auto", marginTop: "1.5rem", opacity: 1, duration: 1, ease: "power1.inOut" }, "+=0.1")
            .to('.chat-row-3 .bubble', { scale: 1, opacity: 1, duration: 1, ease: "power1.out" }, "<");

        tl.to({}, { duration: 0.5 });

    }, { scope: containerRef });

    return (
        <>
            <div ref={containerRef} className="relative h-screen w-full bg-[url('/Images/hero-lightHouse-mobile.webp')] md:bg-[url('/Images/hero-lightHouse.webp')] bg-cover bg-center md:bg-top flex items-center px-6 md:px-0 pb-24 overflow-hidden">
                <div className='absolute w-full h-full top-0 left-0 z-10 opacity-30'>
                    <svg width="100%" height="100%" viewBox="0 0 1280 1032" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                        <path d="M-117.869 -234V1266M-70.5709 -234V1266M-23.2727 -234V1266M24.0253 -234V1266M71.3235 -234V1266M118.622 -234V1266M165.92 -234V1266M213.218 -234V1266M260.516 -234V1266M307.814 -234V1266M355.112 -234V1266M402.41 -234V1266M449.708 -234V1266M497.006 -234V1266M544.304 -234V1266M591.602 -234V1266M638.9 -234V1266M686.199 -234V1266M733.497 -234V1266M780.795 -234V1266M828.093 -234V1266M875.391 -234V1266M922.689 -234V1266M969.987 -234V1266M1017.29 -234V1266M1064.58 -234V1266M1111.88 -234V1266M1159.18 -234V1266M1206.48 -234V1266M1253.78 -234V1266M1301.07 -234V1266M1348.37 -234V1266M1398.75 -233.688L-118.165 -233.688M1398.75 -183.925L-118.165 -183.925M1398.75 -134.162L-118.165 -134.162M1398.75 -84.3991L-118.165 -84.3993M1398.75 -34.6365L-118.165 -34.6366M1398.75 15.1271L-118.165 15.127M1398.75 64.89L-118.165 64.8899M1398.75 114.653L-118.165 114.653M1398.75 164.416L-118.165 164.416M1398.75 214.179L-118.165 214.179M1398.75 263.942L-118.165 263.942M1398.75 313.705L-118.165 313.705M1398.75 363.468L-118.165 363.468M1398.75 413.231L-118.165 413.231M1398.75 462.994L-118.165 462.994M1398.75 512.757L-118.165 512.757M1398.75 562.52L-118.165 562.52M1398.75 612.283L-118.165 612.283M1398.75 662.047L-118.165 662.046M1398.75 711.81L-118.165 711.809M1398.75 761.573L-118.165 761.572M1398.75 811.335L-118.165 811.335M1398.75 861.098L-118.165 861.098M1398.75 910.861L-118.165 910.861M1398.75 960.624L-118.165 960.624M1398.75 1010.39H-118.165M1398.75 1060.15H-118.165M1398.75 1109.91H-118.165M1398.75 1159.68H-118.165M1398.75 1209.44H-118.165M1398.75 1259.2H-118.165" stroke="url(#paint0_radial_212_334)" stroke-opacity="0.3" stroke-width="2" />
                        <path d="M-117.869 -234V1266M-70.5709 -234V1266M-23.2727 -234V1266M24.0253 -234V1266M71.3235 -234V1266M118.622 -234V1266M165.92 -234V1266M213.218 -234V1266M260.516 -234V1266M307.814 -234V1266M355.112 -234V1266M402.41 -234V1266M449.708 -234V1266M497.006 -234V1266M544.304 -234V1266M591.602 -234V1266M638.9 -234V1266M686.199 -234V1266M733.497 -234V1266M780.795 -234V1266M828.093 -234V1266M875.391 -234V1266M922.689 -234V1266M969.987 -234V1266M1017.29 -234V1266M1064.58 -234V1266M1111.88 -234V1266M1159.18 -234V1266M1206.48 -234V1266M1253.78 -234V1266M1301.07 -234V1266M1348.37 -234V1266M1398.75 -233.688L-118.165 -233.688M1398.75 -183.925L-118.165 -183.925M1398.75 -134.162L-118.165 -134.162M1398.75 -84.3991L-118.165 -84.3993M1398.75 -34.6365L-118.165 -34.6366M1398.75 15.1271L-118.165 15.127M1398.75 64.89L-118.165 64.8899M1398.75 114.653L-118.165 114.653M1398.75 164.416L-118.165 164.416M1398.75 214.179L-118.165 214.179M1398.75 263.942L-118.165 263.942M1398.75 313.705L-118.165 313.705M1398.75 363.468L-118.165 363.468M1398.75 413.231L-118.165 413.231M1398.75 462.994L-118.165 462.994M1398.75 512.757L-118.165 512.757M1398.75 562.52L-118.165 562.52M1398.75 612.283L-118.165 612.283M1398.75 662.047L-118.165 662.046M1398.75 711.81L-118.165 711.809M1398.75 761.573L-118.165 761.572M1398.75 811.335L-118.165 811.335M1398.75 861.098L-118.165 861.098M1398.75 910.861L-118.165 910.861M1398.75 960.624L-118.165 960.624M1398.75 1010.39H-118.165M1398.75 1060.15H-118.165M1398.75 1109.91H-118.165M1398.75 1159.68H-118.165M1398.75 1209.44H-118.165M1398.75 1259.2H-118.165" stroke="url(#paint1_radial_212_334)" stroke-opacity="0.3" stroke-width="2" />
                        <defs>
                            <radialGradient id="paint0_radial_212_334" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(0.360711 516) scale(639.639 490.072)">
                                <stop stop-color="white" />
                                <stop offset="1" stop-color="white" stop-opacity="0" />
                            </radialGradient>
                            <radialGradient id="paint1_radial_212_334" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(1279.64 516) rotate(180) scale(639.639 492.39)">
                                <stop stop-color="white" />
                                <stop offset="1" stop-color="white" stop-opacity="0" />
                            </radialGradient>
                        </defs>
                    </svg>
                </div>

                <div className="absolute z-10 inset-0 bg-linear-to-t from-[#0A2C69] to-[#0A2C6900] h-full w-full"></div>
                <Navbar />
                <div className="max-w-7xl mx-auto mt-38 relative z-20 flex flex-col justify-center items-center h-full">
                    <div className="flex flex-col justify-center h-full">
                        <div className="mb-4">
                            <span ref={pillRef} className="inline-flex items-center px-4 py-1.5 rounded-r-[50px] rounded-tl-[50px] bg-white/30 text-white text-base 2xl:text-xl font-semibold">
                                A Career Built on Clarity
                            </span>
                        </div>
                        <h1 ref={headingRef} className="text-4xl lg:text-5xl 2xl:text-6xl font-semibold text-white leading-[1.1] mb-12 tracking-tight drop-shadow-md">
                            Brian W. Damiani's <br />
                            Healthcare CIO Advisory,
                            <span className="font-serif font-light italic text-white/60 mx-4 text-3xl md:text-5xl align-middle">- for -</span>
                            <br />
                            Health Plan IT & <br />
                            Payer Technology
                        </h1>

                        <div className="flex flex-col px-4 md:px-0 w-full max-w-xl transition-all duration-300">

                            <div className="chat-row-1 overflow-hidden">
                                <div className="p-2">
                                    <div className="flex flex-col items-start origin-bottom-left">
                                        <div className="bubble bg-white px-4 py-2 rounded-full text-gray-400 text-lg 2xl:text-xl origin-bottom-left">
                                            For <span className="text-[#0080FF] font-semibold">25+ years,..</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="chat-row-2 overflow-hidden px-2 md:px-0 -ml-12 md:-ml-14">
                                <div className="p-2">
                                    <div className="flex items-end gap-3 origin-bottom-left">
                                        <div className="bubble shrink-0 w-10 md:w-12 h-10 md:h-12 rounded-full overflow-hidden bg-gray-200">
                                            <img src="Images/msg-avtar.webp" alt="Healthcare IT Client - Messaging Interface" title="Direct Communication with Your Fractional CIO" className="w-full h-full object-cover" />
                                        </div>
                                        <div className="bubble relative bg-white max-w-[240px] leading-[1.1] p-4 rounded-3xl rounded-bl-sm shadow-md text-gray-900 text-lg lg:text-xl 2xl:text-xl font-medium origin-bottom-left">
                                            I’ve been navigating <span className="text-gray-400 font-normal">the</span> space between people, technology, <span className="text-gray-400 font-normal">&</span> the realities of healthcare.
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="chat-row-3 overflow-hidden mb-20 px-2 md:px-0 -mr-12 md:-mr-14">
                                <div className="p-2">
                                    <div className="flex items-end justify-end gap-3 ml-auto origin-bottom-right">
                                        <div className="bubble relative bg-[#0080FF] max-w-[240px] leading-[1.1] p-4 rounded-3xl rounded-br-sm shadow-md text-white text-lg lg:text-xl 2xl:text-2xl origin-bottom-right">
                                            This website is the story of that journey...
                                        </div>
                                        <div className="bubble shrink-0 w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                                            <img src="Images/msg-avtar.webp" alt="Brian W. Damiani - Fractional Healthcare CIO" title="Brian W. Damiani - Messaging Reply" className="w-full h-full object-cover" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}