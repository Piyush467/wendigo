import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

export default function JourneySection() {
    const containerRef = useRef(null);

    useGSAP(() => {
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

        const horizontalLines = containerRef.current.querySelectorAll('.horizontal-line');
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

        const mm = gsap.matchMedia();

        mm.add({
            isMobile: "(max-width: 767px)",
            isDesktop: "(min-width: 768px)",
        }, (context) => {
            const { isMobile } = context.conditions;
            const images = containerRef.current.querySelectorAll('.reveal-image');

            images.forEach((img) => {
                gsap.fromTo(img,
                    { opacity: 0, y: 50 },
                    {
                        opacity: isMobile ? 0.5 : 1,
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
        });

        gsap.fromTo('.vertical-line',
            { scaleY: 0 },
            {
                scaleY: 1,
                ease: "none",
                transformOrigin: "top",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top bottom",
                    end: "bottom bottom-=40%",
                    scrub: true
                }
            }
        );

    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="px-6 2xl:px-12 relative h-full">
            <div className="relative py-20">
                <div className="vertical-line absolute left-0 top-0 bottom-0 w-[2px] bg-[#455F8D] origin-top"></div>
                <h2 className="reveal-text pl-8 md:pl-16 lg:pl-24 text-4xl md:text-5xl 2xl:text-7xl text-white/50 mb-32">
                    The <span className="text-white italic serif-font">Journey.</span>
                </h2>

                <div className="relative flex flex-row gap-4 items-start justify-start">
                    <div className="horizontal-line origin-left w-8 md:w-16 lg:w-24 2xl:w-32 h-[2px] bg-[#455F8D]"></div>

                    <div className="flex flex-col -mt-[2%] 2xl:-mt-[1%]">
                        <div className="flex flex-row items-center gap-4 mb-6">
                            <span className="reveal-text serif-font text-3xl md:text-5xl 2xl:text-6xl text-white font-normal" style={{ letterSpacing: '2%' }}>01.</span>
                            <span className="reveal-text serif-font text-xs lg:text-base 2xl:text-xl tracking-widest text-white font-medium uppercase">The Engineer</span>
                        </div>

                        <h3 className="reveal-text serif-font text-3xl lg:text-6xl 2xl:text-7xl text-white mb-10">
                            From Code <span className="font-light text-white/40 mx-2">→</span> Core Systems.
                        </h3>

                        <p className="reveal-text text-[#FFFFFF80] text-sm lg:text-xl 2xl:text-2xl leading-[1.3] max-w-sm md:max-w-md 2xl:max-w-2xl">
                            I began my career at a healthcare software company, quickly moving from writing code to leading engineering. That experience taught me a simple truth: without understanding how systems are built, you cannot truly fix them.
                        </p>
                    </div>
                </div>

                <div className="relative flex flex-row gap-4 items-start justify-start mt-30">
                    <img src="Images/lefthand.webp" alt="Healthcare IT Leadership - Collaborative Teamwork" title="Building high-performing tech cultures in health plans" className="absolute w-96 2xl:w-128 h-auto top-0 -left-6 2xl:-left-12 -z-10 reveal-image" />
                    <div className="top-0 -left-1/3 -z-20 hidden md:block" style={{ position: 'absolute', width: '809.54px', height: '576.37px', background: 'rgba(255, 170, 30, 0.45)', filter: 'blur(300px)', transform: 'rotate(90deg)' }}></div>
                    <div className="horizontal-line origin-left w-8 md:w-64 lg:w-96 h-[2px] bg-[#455F8D]"></div>

                    <div className="flex flex-col -mt-[2%] 2xl:-mt-[1%]">
                        <div className="flex flex-row items-center gap-4 mb-6">
                            <span className="reveal-text serif-font text-3xl md:text-5xl 2xl:text-6xl text-white font-normal" style={{ letterSpacing: '2%' }}>02.</span>
                            <span className="reveal-text serif-font text-xs lg:text-base 2xl:text-xl tracking-widest text-white font-medium uppercase">The Bridge</span>
                        </div>

                        <h3 className="reveal-text serif-font text-3xl lg:text-6xl 2xl:text-7xl text-white mb-10">
                            Where Technology Meets Reality.
                        </h3>

                        <p className="reveal-text text-[#FFFFFF80] text-sm lg:text-xl 2xl:text-2xl leading-[1.3] max-w-sm md:max-w-md 2xl:max-w-2xl">
                            I moved from building software to working directly with the healthcare organizations using it every day. That shift revealed that most issues were operational or cultural, not technical—so I focused on turning technical complexity into clear, measurable business outcomes.
                        </p>
                    </div>
                </div>

                <div className="relative flex flex-row gap-4 items-start justify-start mt-30">
                    <img src="Images/righthand.webp" alt="Healthcare IT Leadership - Collaborative Partnership" title="Delivering measurable IT outcomes for payer organizations" className="absolute w-96 2xl:w-128 h-auto top-0 -right-6 2xl:-right-12 -z-10 reveal-image" />
                    <div className="top-0 -right-1/3 -z-20 hidden md:block" style={{ position: 'absolute', width: '809.54px', height: '576.37px', background: 'rgba(255, 170, 30, 0.45)', filter: 'blur(300px)', transform: 'rotate(90deg)' }}></div>
                    <div className="horizontal-line origin-left w-8 md:w-16 lg:w-24 2xl:w-32 h-[2px] bg-[#455F8D]"></div>

                    <div className="flex flex-col -mt-[2%] 2xl:-mt-[1%]">
                        <div className="flex flex-row items-center gap-4 mb-6">
                            <span className="reveal-text serif-font text-3xl md:text-5xl 2xl:text-6xl text-white font-normal" style={{ letterSpacing: '2%' }}>03.</span>
                            <span className="reveal-text serif-font text-xs lg:text-base 2xl:text-xl tracking-widest text-white font-medium uppercase">The Leader</span>
                        </div>

                        <h3 className="reveal-text serif-font text-3xl lg:text-6xl 2xl:text-7xl text-white mb-10">
                            Leading Through Crisis and Change.
                        </h3>

                        <p className="reveal-text text-[#FFFFFF80] text-sm lg:text-xl 2xl:text-2xl leading-[1.3] max-w-sm md:max-w-md 2xl:max-w-2xl">
                            I began my career at a healthcare software company, quickly moving from writing code to leading engineering. That experience taught me a simple truth: without understanding how systems are built, you cannot truly fix them.
                        </p>
                    </div>
                </div>

                <div className="relative flex flex-row gap-4 items-start justify-start mt-30">
                    <div className="horizontal-line origin-left w-8 md:w-64 lg:w-96 h-[2px] bg-[#455F8D]"></div>

                    <div className="flex flex-col -mt-[2%] 2xl:-mt-[1%]">
                        <div className="flex flex-row items-center gap-4 mb-6">
                            <span className="reveal-text serif-font text-3xl md:text-5xl 2xl:text-6xl text-white font-normal" style={{ letterSpacing: '2%' }}>04.</span>
                            <span className="reveal-text serif-font text-xs lg:text-base 2xl:text-xl tracking-widest text-white font-medium uppercase">The Consultant</span>
                        </div>

                        <h3 className="reveal-text serif-font text-3xl lg:text-6xl 2xl:text-7xl text-white mb-10">
                            Scaling Experience Into Impact.
                        </h3>

                        <p className="reveal-text text-[#FFFFFF80] text-sm lg:text-xl 2xl:text-2xl leading-[1.3] max-w-sm md:max-w-md 2xl:max-w-2xl">
                            I began my career at a healthcare software company, quickly moving from writing code to leading engineering. That experience taught me a simple truth: without understanding how systems are built, you cannot truly fix them.
                        </p>
                    </div>
                </div>

                <div className="relative flex flex-row gap-4 items-start justify-start mt-30">
                    <div className="horizontal-line origin-left w-8 md:w-16 lg:w-24 2xl:w-32 h-[2px] bg-[#455F8D]"></div>

                    <div className="flex flex-col -mt-[2%] 2xl:-mt-[1%]">
                        <div className="flex flex-row items-center gap-4 mb-6">
                            <span className="reveal-text serif-font text-3xl md:text-5xl 2xl:text-6xl text-white font-normal" style={{ letterSpacing: '2%' }}>05.</span>
                            <span className="reveal-text serif-font text-xs lg:text-base 2xl:text-xl tracking-widest text-white font-medium uppercase">The Entrepreneur</span>
                        </div>

                        <h3 className="reveal-text serif-font text-3xl lg:text-6xl 2xl:text-7xl text-white mb-10">
                            Wendigo Advisors Begins.
                        </h3>

                        <p className="reveal-text text-[#FFFFFF80] text-sm lg:text-xl leading-[1.3] max-w-sm md:max-w-4xl">
                            I began my career at a healthcare software company, quickly moving from writing code to leading engineering. That experience taught me a simple truth: without understanding how systems are built, you cannot truly fix them.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}