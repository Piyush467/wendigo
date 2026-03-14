import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function TechnicalSection() {
    const containerRef = useRef(null);
    const lineRef = useRef(null);
    const [pathData, setPathData] = useState("M -500 250 L 740 250 L 740 40 L 1600 40");
    useEffect(() => {
        const updatePath = () => {
            const width = window.innerWidth;

            if (width < 768) {
                setPathData(`M 30 -50 L 30 800`);
            } else {
                const startX = -100;
                const endX = width + 100;
                const turnX = width / 2;
                const bottomY = 250;
                const topY = 40;

                const newPath = `M ${startX} ${bottomY} L ${turnX} ${bottomY} L ${turnX} ${topY} L ${endX} ${topY}`;
                setPathData(newPath);
            }
        };
        updatePath();
        window.addEventListener('resize', updatePath);
        return () => window.removeEventListener('resize', updatePath);
    }, []);

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 60%",
                end: "bottom 80%",
                toggleActions: "play none none reverse"
            }
        });
        tl.from(".tech-heading-1", {
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
        });

        tl.from(".tech-line-right", {
            scaleX: 0,
            transformOrigin: "right center",
            duration: 0.8,
            ease: "power3.out"
        }, "-=0.4");

        tl.from(".tech-line-left", {
            scaleX: 0,
            transformOrigin: "right center",
            duration: 0.8,
            ease: "power3.out"
        }, ">");

        tl.from([".tech-heading-2", ".tech-heading-word"], {
            y: 30,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.1
        }, "<");

        tl.from(".tech-heading-3", {
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
        }, "-=0.4");

        tl.fromTo(lineRef.current,
            { strokeDasharray: 4000, strokeDashoffset: 4000 },
            { strokeDashoffset: 0, duration: 2, ease: "power2.inOut" },
            "-=0.2"
        );

        tl.from(".tech-text-block", {
            y: -20,
            opacity: 0,
            duration: 0.8,
            stagger: 0.4,
            ease: "power2.out"
        }, "-=1.5");

        tl.from(".tech-text-block2", {
            y: 20,
            opacity: 0,
            duration: 0.8,
            stagger: 0.4,
            ease: "power2.out"
        }, "-=1.5");

    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="w-full h-full md:h-screen bg-transparent flex flex-col items-center justify-center py-20 md:py-32 px-4 overflow-hidden">
            <div className="w-full px-4 md:px-24 flex flex-col items-start text-start mb-12 md:mb-24 relative z-10">
                <h2 className="tech-heading-1 text-3xl md:text-6xl serif-font text-[#000000]">
                    Technical Engineering
                </h2>

                <div className="flex items-center justify-start gap-6 w-full my-0 md:my-2">
                    <div className="relative flex items-baseline gap-4">
                        <div className='tech-line-left absolute top-1/2 right-full mr-5 w-1/4 h-[2px] bg-linear-to-l from-[#000000] to-transparent z-0'></div>
                        <span className="tech-heading-2 text-3xl md:text-6xl serif-font text-[#000000]">Degree + MBA</span>
                        <span className="tech-heading-word text-3xl md:text-6xl serif-font text-[#0000003D]">with</span>
                        <div className='tech-line-right absolute top-1/2 left-full ml-5 w-[200%] h-[2px] bg-linear-to-r from-[#000000] to-transparent z-0'></div>
                    </div>
                </div>

                <h2 className="tech-heading-3 text-3xl md:text-6xl serif-font text-[#000000]">
                    Healthcare IT Specialization.
                </h2>
            </div>

            <div className="relative w-full min-h-[400px] h-auto md:h-[300px] flex flex-col md:block">
                <svg className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-visible">
                    <defs>
                        <mask id="techMask">
                            <path ref={lineRef} d={pathData} stroke="white" strokeWidth="2" fill="none" />
                        </mask>
                    </defs>
                    <path
                        d={pathData}
                        mask="url(#techMask)"
                        fill="none"
                        stroke="#0080FF"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                        strokeOpacity="1"
                    />
                </svg>
                <div className="tech-text-block relative md:absolute left-0 md:left-[20%] top-auto md:top-[160px] max-w-sm md:max-w-md text-left pl-12 md:pl-0 mb-10 md:mb-0">
                    <p className="text-xl md:text-[24px] font-sf text-[#0000003D]">
                        / <span className="text-[#0080FF] font-normal">Engineering background</span> with <br />
                        <span className="text-[#0080FF] font-normal">MBA-level business leadership.</span>
                    </p>
                </div>
                <div className="tech-text-block2 relative md:absolute right-0 md:right-[12%] top-auto md:top-[70px] max-w-xl text-left pl-12 md:pl-0">
                    <p className="text-xl md:text-[24px] font-sf text-[#0000003D]">
                        / <span className="text-[#0080FF] font-normal">Focused expertise</span> in <span className="text-[#0080FF] font-normal">IT strategy, culture <br />
                            change, security, compliance,</span> and <span className="text-[#0080FF] font-normal">healthcare IT governance.</span>
                    </p>
                </div>

            </div>
        </div>
    );
}