import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function ApprochSection() {
    const containerRef = useRef(null);
    const lineRef = useRef(null);
    const pinContainerRef = useRef(null);
    const contentRef = useRef(null);

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 95%",
                end: "top top+=50%",
                scrub: 1,
            }
        });

        if (lineRef.current) {
            const length = lineRef.current.getTotalLength();
            tl.fromTo(lineRef.current,
                { strokeDashoffset: length, strokeDasharray: length },
                { strokeDashoffset: 0, duration: 1, ease: "none" },
                "-=0"
            );
        }

    }, { scope: containerRef });

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: pinContainerRef.current,
                start: "top top",
                end: "+=160%",
                pin: true,
                scrub: 1,
            }
        });

        tl.fromTo(".approach-heading", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 });
        tl.fromTo(contentRef.current,
            { y: "-10vh" },
            {
                y: () => {
                    const contentHeight = 1600;
                    return -(contentHeight - window.innerHeight + 120);
                },
                ease: "none",
                duration: 10
            },
            "<"
        );

    }, { scope: containerRef });

    const pathD = "M 86 0 L 86 40 L 190 40";

    return (
        <div ref={pinContainerRef} className="relative w-full h-screen overflow-hidden bg-white">
            <h2 className="approach-heading absolute top-[12%] left-[18%] text-5xl md:text-6xl serif-font text-start text-black z-20 w-full pointer-events-none">
                What Sets My IT Advisory<br />Approach Apart.
            </h2>
            <div ref={containerRef} className="relative min-h-screen w-full flex flex-col items-center overflow-hidden">
                <div className="absolute z-20 flex flex-row items-center justify-center top-[4%] left-[18%] text-5xl text-[#000000] serif-font">03. <span className='text-base uppercase font-sf'>THE APPROACH</span></div>

                <svg className="z-20 w-full h-full pointer-events-none overflow-visible hidden md:block" viewBox="0 0 1152 400" preserveAspectRatio="none">
                    <path
                        ref={lineRef}
                        d={pathD}
                        fill="none"
                        stroke="#000000"
                        strokeWidth="1.5"
                        strokeOpacity="1"
                    />
                </svg>

                <div ref={contentRef} className="relative w-full max-w-5xl flex flex-col items-center">

                    <svg className="absolute top-0 left-0 w-full h-[1200px] pointer-events-none overflow-visible" viewBox="0 0 1024 1200" preserveAspectRatio="none">
                        <path d="M 512 -300 L 512 1200" stroke="#000000" strokeOpacity="1" strokeWidth="1" fill="none" />
                        <path d="M 512 100 L 600 100" stroke="#1E1E1E" strokeOpacity="1" strokeWidth="1" fill="none" />
                        <path d="M 512 400 L 424 400" stroke="#1E1E1E" strokeOpacity="1" strokeWidth="1" fill="none" />
                        <path d="M 512 700 L 600 700" stroke="#1E1E1E" strokeOpacity="1" strokeWidth="1" fill="none" />
                    </svg>

                    <div className="absolute top-[60px] left-[620px] max-w-sm text-left">
                        <h3 className="text-[42px] serif-font italic text-black mb-2">Culture First</h3>
                        <p className="font-sf text-xl text-[#000000A3] leading-none">
                            Technology transformation fails without organizational buy-in. I start with people, not systems.
                        </p>
                    </div>

                    <div className="absolute top-[360px] right-[620px] max-w-xs text-right">
                        <h3 className="text-[42px] serif-font italic text-black mb-2">Clarity Over Jargon</h3>
                        <p className="font-sf text-xl text-[#000000A3] leading-none">
                            CEOs need clear answers, not technical reports—I translate complexity into confident decisions.
                        </p>
                    </div>

                    <div className="absolute top-[660px] left-[620px] max-w-xs text-left">
                        <h3 className="text-[42px] serif-font italic text-black mb-2">Measurable Results</h3>
                        <p className="font-sf text-xl text-[#000000A3] leading-none">
                            Consulting should deliver improvements you can measure—security scores, cost savings, operational stability.
                        </p>
                    </div>

                </div>

                <div className="absolute -z-10 top-0 left-0 w-full h-[60%] bg-gradient-to-b from-[#FFFFFF] via-white to-transparent z-10 pointer-events-none"></div>
                <div className="absolute hidden xl:block bottom-0 left-0 w-full h-[15%] bg-gradient-to-t from-[#FFFFFF] via-white to-transparent z-10 pointer-events-none"></div>

            </div>
        </div>
    )
}