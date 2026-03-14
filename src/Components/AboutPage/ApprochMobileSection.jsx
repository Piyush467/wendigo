import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function ApprochMobileSection() {
    const containerRef = useRef(null);
    const pinContainerRef = useRef(null);
    const contentRef = useRef(null);

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: pinContainerRef.current,
                start: "top top",
                end: "+=150%",
                pin: true,
                scrub: 1,
            }
        });

        tl.fromTo(".approach-heading", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 });
        tl.fromTo(contentRef.current,
            { y: "120px" },
            {
                y: () => {
                    const contentHeight = 1200;
                    const offset = contentHeight - window.innerHeight + 100;
                    return offset > 0 ? -offset : 0;
                },
                ease: "none",
                duration: 10
            },
            "<"
        );

    }, { scope: containerRef });

    return (
        <div ref={pinContainerRef} className="relative w-full h-screen flex flex-col overflow-hidden bg-white">
            <div className="absolute top-6 left-6 z-20 flex flex-row items-center text-4xl text-black serif-font">
                03. <span className='text-xs font-bold uppercase font-sf ml-2 tracking-widest'>THE APPROACH</span>
            </div>

            <h2 className="approach-heading absolute top-20 left-6 right-6 text-4xl serif-font text-start text-black z-20 leading-tight">
                What Sets My IT<br />Advisory Approach Apart.
            </h2>
            <div ref={containerRef} className="relative h-full w-full flex flex-col mt-48 overflow-hidden">
                <div ref={contentRef} className="relative w-full h-[1000px]">
                    <svg className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-visible" viewBox="0 0 400 1000" preserveAspectRatio="xMinYMin slice">
                        <path d="M 40 0 L 40 1000" stroke="#000000" strokeOpacity="0.2" strokeWidth="2" fill="none" strokeDasharray="4 4" />
                        <path d="M 40 0 L 40 1000" stroke="#000000" strokeOpacity="1" strokeWidth="2" fill="none" />
                        <circle cx="40" cy="100" r="4" fill="black" />
                        <path d="M 40 100 L 70 100" stroke="#000000" strokeWidth="2" />
                        <circle cx="40" cy="400" r="4" fill="black" />
                        <path d="M 40 400 L 70 400" stroke="#000000" strokeWidth="2" />
                        <circle cx="40" cy="700" r="4" fill="black" />
                        <path d="M 40 700 L 70 700" stroke="#000000" strokeWidth="2" />
                        <circle cx="40" cy="700" r="4" fill="black" />
                        <path d="M 40 700 L 70 700" stroke="#000000" strokeWidth="2" />
                    </svg>

                    <div className="absolute top-[80px] left-[80px] pr-6">
                        <h3 className="text-3xl serif-font italic text-black mb-2">Culture First</h3>
                        <p className="font-sf text-lg text-[#000000A3] leading-snug">
                            Technology transformation fails without organizational buy-in. I start with people, not systems.
                        </p>
                    </div>

                    <div className="absolute top-[380px] left-[80px] pr-6">
                        <h3 className="text-3xl serif-font italic text-black mb-2">Clarity Over Jargon</h3>
                        <p className="font-sf text-lg text-[#000000A3] leading-snug">
                            CEOs need clear answers, not technical reports—I translate complexity into confident decisions.
                        </p>
                    </div>

                    <div className="absolute top-[680px] left-[80px] pr-6">
                        <h3 className="text-3xl serif-font italic text-black mb-2">Measurable Results</h3>
                        <p className="font-sf text-lg text-[#000000A3] leading-snug">
                            Consulting should deliver improvements you can measure—security scores, cost savings, operational stability.
                        </p>
                    </div>

                </div>

                <div className="absolute top-0 left-0 w-full h-[20%] bg-gradient-to-b from-white via-white to-transparent z-10 pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-full h-[30%] bg-gradient-to-t from-white via-white to-transparent z-10 pointer-events-none"></div>

            </div>
        </div>
    )
}