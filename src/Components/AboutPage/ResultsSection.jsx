import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function ResultsSection() {
    const containerRef = useRef(null);
    const lineRef = useRef(null);

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 70%",
                end: "bottom 80%",
                scrub: 1,
            }
        });

        tl.from(".results-sub", { opacity: 0, x: -30, duration: 1, ease: "power2.out" });
        tl.from(".results-heading", { opacity: 0, y: 50, duration: 1.5, ease: "power3.out" }, "<+0.5");
        tl.from(".results-desc", { opacity: 0, y: 30, duration: 1, ease: "power2.out" }, "<+0.5");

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

        if (lineRef.current) {
            const length = lineRef.current.getTotalLength();
            tl.fromTo(lineRef.current,
                { strokeDashoffset: length, strokeDasharray: length },
                { strokeDashoffset: 0, duration: 10, ease: "none" },
                "-=0.5"
            );
        }

        tl.from(".result-card", {
            opacity: 0,
            scale: 0.8,
            y: 50,
            duration: 2,
            stagger: 3,
            ease: "back.out(1.2)"
        }, "<+1");

    }, { scope: containerRef });

    const pathD = "M -500 150 L 140 150 L 140 220 L 576 220 L 576 400 L 1012 400 L 1012 490 L 2000 490 ";

    return (
        <div ref={containerRef} className="w-full bg-transparent px-4 md:px-24 overflow-hidden relative">
            <div className="max-w-6xl 2xl:w-full mx-auto">
                <div className="results-sub flex items-center mb-12">
                    <div className="flex justify-center items-center gap-4">
                        <div className="tech-line-left absolute top-1/2 right-full mr-5 w-[10%] h-[1px] bg-linear-to-l from-[#000000] to-transparent z-0" style={{ maskImage: "linear-gradient(to right, black 50%, transparent 50%)", maskSize: "8px 100%", WebkitMaskImage: "linear-gradient(to right, black 50%, transparent 50%)", WebkitMaskSize: "8px 100%" }}></div>
                        <span className="text-base font-medium font-sf uppercase text-[#000000]">The Results</span>
                        <div className='tech-line-right absolute top-1/2 left-[10%] ml-5 w-[100%] h-[1px] bg-linear-to-r from-[#000000] to-transparent z-0' style={{ maskImage: "linear-gradient(to right, black 50%, transparent 50%)", maskSize: "8px 100%", WebkitMaskImage: "linear-gradient(to right, black 50%, transparent 50%)", WebkitMaskSize: "8px 100%" }}></div>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row gap-12 items-start mb-24">
                    <h2 className="results-heading text-5xl md:text-6xl serif-font text-black leading-[1.1] tracking-tight max-w-2xl">
                        Payer IT Leadership driving high-impact turnarounds with measurable outcomes.
                    </h2>
                    <div className="absolute top-[22%] left-[40%] flex md:pt-16 md:justify-end">
                        <p className="results-desc text-xl leading-[1.2] font-sf text-[#0000006B] max-w-2xl">
                            Strengthened cybersecurity maturity, recovered significant vendor overpayments, stabilized critical services immediately, and restored confidence in struggling IT environments.
                        </p>
                    </div>
                </div>

                <div className="relative h-auto md:h-[700px] w-full">
                    <svg className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-visible hidden md:block" viewBox="0 0 1152 800" preserveAspectRatio="none">
                        <path
                            ref={lineRef}
                            d={pathD}
                            fill="none"
                            stroke="#0080FF"
                            strokeWidth="1.5"
                            strokeOpacity="1"
                        />
                    </svg>

                    <div className="flex flex-col md:flex-row justify-between relative z-10 items-start w-full">
                        <div className="result-card bg-[#FFFFFF] border-2 border-[#0080FFA3] rounded-lg p-8 aspect-[1/1.1] flex flex-col items-center justify-center text-center" style={{ boxShadow: "0px 0px 6px 0px rgba(0, 128, 255, 0.32)" }}>
                            <h3 className="text-5xl md:text-6xl serif-font text-[#0080FF] mb-2">$600K+</h3>
                            <p className="text-xl font-sf font-bold text-black mb-4">Recovered</p>
                            <p className="text-base font-sf text-[#00000080] uppercase leading-relaxed font-medium">
                                Vendor Payment<br />Identification & Cost<br />Optimization.
                            </p>
                        </div>

                        <div className="result-card mt-[13%] bg-[#FFFFFF] border-2 border-[#0080FFA3] rounded-lg p-8 aspect-[1/1.1] flex flex-col items-center justify-center text-center" style={{ boxShadow: "0px 0px 6px 0px rgba(0, 128, 255, 0.32)" }}>
                            <h3 className="flex flex-row gap-2 justify-center items-center text-5xl md:text-7xl serif-font text-[#0080FF] mb-2">60 <svg width="21" height="18" viewBox="0 0 21 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M20.7441 9.36955L12.8691 17.2446C12.7049 17.4087 12.4822 17.501 12.25 17.501C12.0178 17.501 11.7951 17.4087 11.6309 17.2446C11.4668 17.0804 11.3745 16.8577 11.3745 16.6255C11.3745 16.3933 11.4668 16.1706 11.6309 16.0064L18.013 9.62549H0.875C0.642936 9.62549 0.420376 9.5333 0.256282 9.36921C0.0921874 9.20511 0 8.98255 0 8.75049C0 8.51842 0.0921874 8.29586 0.256282 8.13177C0.420376 7.96767 0.642936 7.87549 0.875 7.87549H18.013L11.6309 1.49455C11.4668 1.33036 11.3745 1.10768 11.3745 0.875486C11.3745 0.643293 11.4668 0.42061 11.6309 0.256424C11.7951 0.0922384 12.0178 0 12.25 0C12.4822 0 12.7049 0.0922384 12.8691 0.256424L20.7441 8.13142C20.8254 8.21269 20.89 8.30919 20.934 8.41541C20.978 8.52164 21.0007 8.6355 21.0007 8.75049C21.0007 8.86547 20.978 8.97934 20.934 9.08556C20.89 9.19178 20.8254 9.28829 20.7441 9.36955Z" fill="#0080FF" />
                            </svg>
                                90+</h3>
                            <p className="text-xl font-sf font-bold text-black mb-4">Security Score</p>
                            <p className="text-base font-sf text-[#00000080] uppercase leading-relaxed font-medium">
                                Microsoft Security<br />Posture<br />Transformation.
                            </p>
                        </div>
                        <div className="result-card mt-[26%] bg-[#FFFFFF] border-2 border-[#0080FFA3] rounded-lg p-8 aspect-[1/1.1] flex flex-col items-center justify-center text-center" style={{ boxShadow: "0px 0px 6px 0px rgba(0, 128, 255, 0.32)" }}>
                            <h3 className="text-5xl md:text-7xl italic serif-font text-[#0080FF] mb-2">0</h3>
                            <p className="text-xl font-sf font-bold text-black mb-4">Day–1 Issues</p>
                            <p className="text-base font-sf text-[#00000080] uppercase leading-relaxed font-medium">
                                Operational Stability<br />Delivered.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

        </div >
    );
}