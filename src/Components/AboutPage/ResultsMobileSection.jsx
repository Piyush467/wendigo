import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function ResultsMobileSection() {
    const containerRef = useRef(null);
    const lineRef = useRef(null);

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 80%",
                end: "bottom 80%",
                scrub: 1,
            }
        });

        tl.from(".results-sub", { opacity: 0, x: -20, duration: 1, ease: "power2.out" });
        tl.from(".results-heading", { opacity: 0, y: 30, duration: 1, ease: "power3.out" }, "<+0.3");
        tl.from(".results-desc", { opacity: 0, y: 20, duration: 1, ease: "power2.out" }, "<+0.3");

        if (lineRef.current) {
            const length = lineRef.current.getTotalLength();
            tl.fromTo(lineRef.current,
                { strokeDashoffset: length, strokeDasharray: length },
                { strokeDashoffset: 0, duration: 2, ease: "none" },
                "-=0.5"
            );
        }

        tl.from(".result-card", {
            opacity: 0,
            scale: 0.9,
            y: 30,
            duration: 1,
            stagger: 0.5,
            ease: "back.out(1.1)"
        }, "<+0.5");

    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="w-full h-full bg-white px-6 overflow-hidden relative -mt-40">

            <div className="mb-12 relative z-10">
                <div className="results-sub flex items-center mb-6">
                    <span className="text-sm font-bold font-sf uppercase text-black tracking-widest">The Results</span>
                    <div className="h-[1px] bg-black w-16 ml-4 opacity-30"></div>
                </div>

                <h2 className="results-heading text-4xl serif-font text-black leading-tight tracking-tight mb-6">
                    Payer IT Leadership driving high-impact turnarounds with measurable outcomes.
                </h2>

                <p className="results-desc text-lg leading-relaxed font-sf text-black/60">
                    Strengthened cybersecurity maturity, recovered significant vendor overpayments, stabilized critical services immediately, and restored confidence in struggling IT environments.
                </p>
            </div>

            <div className="relative w-full pb-12">
                <svg className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-visible z-0" preserveAspectRatio="none">

                    <path
                        d="M 50% 0 L 50% 100%"
                        stroke="#0080FF"
                        strokeWidth="2"
                        strokeDasharray="6 6"
                        strokeOpacity="0.2"
                    />
                    <path
                        ref={lineRef}
                        d="M 50% 0 L 50% 100%"
                        fill="none"
                        stroke="#0080FF"
                        strokeWidth="2"
                        strokeOpacity="1"
                    />
                </svg>

                <div className="flex flex-col gap-12 relative z-10">
                    <div className="result-card bg-white border border-[#0080FF] rounded-xl p-8 flex flex-col items-center justify-center text-center shadow-lg shadow-[#0080FF]/10 mx-auto w-full max-w-sm">
                        <h3 className="text-5xl serif-font text-[#0080FF] mb-2">$600K+</h3>
                        <p className="text-lg font-bold font-sf text-black mb-2">Recovered</p>
                        <p className="text-sm font-medium font-sf text-black/50 uppercase leading-relaxed">
                            Vendor Payment<br />Identification & Cost<br />Optimization.
                        </p>
                    </div>
                    <div className="result-card bg-white border border-[#0080FF] rounded-xl p-8 flex flex-col items-center justify-center text-center shadow-lg shadow-[#0080FF]/10 mx-auto w-full max-w-sm">
                        <h3 className="flex flex-row gap-2 justify-center items-center text-5xl serif-font text-[#0080FF] mb-2">
                            60 <span className="text-2xl mt-2">→</span> 90+
                        </h3>
                        <p className="text-lg font-bold font-sf text-black mb-2">Security Score</p>
                        <p className="text-sm font-medium font-sf text-black/50 uppercase leading-relaxed">
                            Microsoft Security<br />Posture<br />Transformation.
                        </p>
                    </div>
                    <div className="result-card bg-white border border-[#0080FF] rounded-xl p-8 flex flex-col items-center justify-center text-center shadow-lg shadow-[#0080FF]/10 mx-auto w-full max-w-sm">
                        <h3 className="text-5xl italic serif-font text-[#0080FF] mb-2">0</h3>
                        <p className="text-lg font-bold font-sf text-black mb-2">Day–1 Issues</p>
                        <p className="text-sm font-medium font-sf text-black/50 uppercase leading-relaxed">
                            Operational Stability<br />Delivered.
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
}