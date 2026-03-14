import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

export default function WhoSection() {
    const containerRef = useRef(null);
    const centerLineRef = useRef(null);
    const topWaveRef = useRef(null);
    const bottomWaveRef = useRef(null);
    const maskRectRef = useRef(null);
    const nodesRef = useRef([]);
    const textGroupsRef = useRef([]);
    const lineRef = useRef(null);
    const container2Ref = useRef(null);
    const titleRef = useRef(null);
    const subRef = useRef(null);

    const mobileContainerRef = useRef(null);
    const mobileWave1Ref = useRef(null);
    const mobileWave2Ref = useRef(null);
    const mobileNodesRef = useRef([]);
    const mobileTextRef = useRef([]);

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top bottom",
                end: "bottom top",
                toggleActions: "play none none reverse"
            }
        });

        const shapes = container2Ref.current.querySelectorAll(".bg-shape");
        const entryTl = gsap.timeline({
            scrollTrigger: {
                trigger: container2Ref.current,
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });

        const tl2 = gsap.timeline({
            scrollTrigger: {
                trigger: container2Ref.current,
                start: "top 95%",
                end: "center bottom-=40%",
                scrub: 1,
            }
        });

        entryTl.from(shapes, {
            y: -800,
            duration: 1.5,
            stagger: 0.2,
            ease: "power3.out"
        }, 0);

        if (lineRef.current) {
            const length = lineRef.current.getTotalLength();
            tl2.fromTo(lineRef.current,
                { strokeDashoffset: length, strokeDasharray: length },
                { strokeDashoffset: 0, duration: 10, ease: "none" },
                0
            );
        }

        if (titleRef.current && subRef.current) {
            const titleSplit = new SplitType(titleRef.current, { types: 'chars,lines' });
            const subSplit = new SplitType(subRef.current, { types: 'lines,words' });

            gsap.from(titleSplit.chars, {
                scrollTrigger: {
                    trigger: titleRef.current,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                },
                y: 10,
                opacity: 0,
                stagger: 0.05,
                duration: 0.8,
                ease: "back.out(1.7)"
            });

            gsap.from(subSplit.words, {
                scrollTrigger: {
                    trigger: subRef.current,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                },
                y: 20,
                opacity: 0,
                stagger: 0.05,
                duration: 0.8,
                ease: "power2.out"
            });
        }

        // Desktop Animations
        tl.fromTo(centerLineRef.current,
            { scaleX: 0 },
            { scaleX: 1, duration: 1.5, ease: "power2.out", transformOrigin: "left center" }
        );

        tl.fromTo(topWaveRef.current,
            { strokeDasharray: 2000, strokeDashoffset: 2000 },
            { strokeDashoffset: 0, duration: 2, ease: "power1.inOut" },
            "-=1"
        );

        tl.fromTo(maskRectRef.current,
            { width: "0%" },
            { width: "100%", duration: 2, ease: "power1.inOut" },
            "<"
        );

        tl.fromTo(nodesRef.current,
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.5, stagger: 0.2, ease: "back.out(1.7)" },
            "-=1.5"
        );

        tl.fromTo(textGroupsRef.current,
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.3, ease: "power2.out" },
            "-=1"
        );

        // Mobile Animations
        const mobileTl = gsap.timeline({
            scrollTrigger: {
                trigger: mobileContainerRef.current,
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });

        if (mobileWave1Ref.current && mobileWave2Ref.current) {
            const len1 = mobileWave1Ref.current.getTotalLength();

            mobileTl.fromTo([mobileWave1Ref.current, mobileWave2Ref.current],
                { strokeDashoffset: len1, strokeDasharray: len1 },
                { strokeDashoffset: 0, duration: 2, ease: "power1.inOut" }
            );
        }

        mobileTl.fromTo(mobileNodesRef.current,
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.5, stagger: 0.3, ease: "back.out(1.7)" },
            "-=1.5"
        );

        mobileTl.fromTo(mobileTextRef.current,
            { x: 20, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.8, stagger: 0.3, ease: "power2.out" },
            "-=1.2"
        );

    }, { scope: containerRef, scope2: container2Ref, scope3: mobileContainerRef });

    const pathD = "M 400 0 L 400 150 L 500 150";

    const addToNodes = (el) => {
        if (el && !nodesRef.current.includes(el)) nodesRef.current.push(el);
    };
    const addToText = (el) => {
        if (el && !textGroupsRef.current.includes(el)) textGroupsRef.current.push(el);
    };

    const addToMobileNodes = (el) => {
        if (el && !mobileNodesRef.current.includes(el)) mobileNodesRef.current.push(el);
    };
    const addToMobileText = (el) => {
        if (el && !mobileTextRef.current.includes(el)) mobileTextRef.current.push(el);
    };

    return (
        <div className="relative w-full min-h-screen bg-transparent overflow-hidden flex flex-col items-center">
            <div ref={container2Ref} className="relative w-full h-[50vh] md:h-full z-30">
                <svg width="100%" height="80%" className='absolute md:relative -top-1/6' viewBox="0 0 1280 782" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <ellipse className="bg-shape" cx="640" cy="-52" rx="756" ry="834" fill="white" fill-opacity="0.1" />
                    <path className="bg-shape" d="M640 -885.5C1057.21 -885.5 1395.5 -512.377 1395.5 -52C1395.5 408.377 1057.21 781.5 640 781.5C222.794 781.5 -115.5 408.377 -115.5 -52C-115.5 -512.377 222.794 -885.5 640 -885.5Z" stroke="white" stroke-opacity="0.32" />
                    <ellipse className="bg-shape" cx="640" cy="-149.5" rx="735" ry="805.5" fill="white" fill-opacity="0.1" />
                    <path className="bg-shape" d="M640 -954.5C1045.61 -954.5 1374.5 -594.133 1374.5 -149.5C1374.5 295.133 1045.61 655.5 640 655.5C234.389 655.5 -94.5 295.133 -94.5 -149.5C-94.5 -594.133 234.389 -954.5 640 -954.5Z" stroke="white" stroke-opacity="0.32" />
                    <circle className="bg-shape" cx="640" cy="-159" r="683" fill="white" fill-opacity="0.1" />
                    <circle className="bg-shape" cx="640" cy="-159" r="682.5" stroke="white" stroke-opacity="0.32" />
                </svg>
                <svg className="z-40 absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden hidden md:block" viewBox="0 0 1152 400" preserveAspectRatio="none">
                    <path
                        ref={lineRef}
                        d={pathD}
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                        strokeOpacity="1"
                    />
                </svg>
                <div className='w-full absolute z-20 md:top-[35%] md:left-[45%] top-[10%] left-[20%]'>
                    <div ref={titleRef} className="max-w-xs text-5xl text-[#ffffff] serif-font flex items-start gap-2"><h2>03. </h2><h4 className='text-base uppercase font-sf'>WHO I AM</h4></div>
                    <div ref={subRef} className="max-w-xs md:max-w-xl leading-[1.2] mt-14 md:mt-4 text-4xl md:text-6xl text-[#ffffff] serif-font">
                        Led Engineering Teams, served as CIO, Founded Strategic Advisory Firm.
                    </div>
                </div>
            </div>
            <div ref={containerRef} className="relative w-[120%] h-[600px] hidden md:flex items-center justify-center">
                <svg className="absolute w-full h-full overflow-visible" viewBox="0 0 1280 600" preserveAspectRatio="none">
                    <defs>
                        <mask id="dashedMask">
                            <rect ref={maskRectRef} x="0" y="0" width="0" height="100%" fill="white" />
                        </mask>
                    </defs>
                    <line ref={centerLineRef} x1="0" y1="300" x2="1280" y2="300" stroke="#0080FF" strokeWidth="2" strokeOpacity="0.6" />

                    <path ref={topWaveRef} d="M0,300 Q128,250 256,300 Q384,370 512,300 Q640,210 768,300 Q896,410 1024,300 Q1152,170 1280,300"
                        fill="none" stroke="#0080FF" strokeWidth="1.5" strokeOpacity="0.8" />

                    <path ref={bottomWaveRef} d="M0,300 Q128,350 256,300 Q384,230 512,300 Q640,390 768,300 Q896,190 1024,300 Q1152,430 1280,300"
                        fill="none" stroke="#0080FF" strokeWidth="1.5" strokeOpacity="0.6" strokeDasharray="6 6" mask="url(#dashedMask)" />
                </svg>

                <div className="absolute left-[19.5%] top-1/2 -translate-y-1/2 rounded-sm w-3 h-3 bg-[#0080FF] z-10" ref={addToNodes}></div>
                <div className="absolute left-[19.5%] bottom-[50%] w-0 h-0" ref={addToText}>

                    <div className="w-[2px] h-42 bg-[#0080FF] absolute left-[5px] bottom-2"></div>
                    <div className="w-20 h-[2px] bg-[#0080FF] absolute left-[5px] bottom-[175px]"></div>
                    <p className="absolute left-28 bottom-[150px] text-[#0080FF] text-xl font-serif italic w-[24rem] leading-tight">
                        Led engineering division at healthcare software vendors (QCSI, TriZetto).
                    </p>
                </div>

                <div className="absolute left-[39.5%] top-1/2 -translate-y-1/2 rounded-sm w-3 h-3 bg-[#0080FF] z-10" ref={addToNodes}></div>
                <div className="absolute left-[39.5%] top-[50%] w-0 h-0" ref={addToText}>
                    <div className="w-[2px] h-32 bg-[#0080FF] absolute left-[5px] top-2"></div>
                    <p className="absolute -left-32 top-[140px] text-[#0080FF] text-lg font-serif italic w-64 text-center leading-tight">
                        Served as Interim/Full-time CIO for multiple healthcare organizations.
                    </p>
                </div>

                <div className="absolute left-[59.5%] top-1/2 -translate-y-1/2 rounded-sm w-3 h-3 bg-[#0080FF] z-10" ref={addToNodes}></div>
                <div className="absolute left-[59.5%] bottom-[50%] w-0 h-0" ref={addToText}>
                    <div className="w-[2px] h-32 bg-[#0080FF] absolute left-[5px] bottom-2"></div>
                    <p className="absolute -left-32 bottom-[140px] text-[#0080FF] text-lg font-serif italic w-64 text-center leading-tight">
                        Helped a consulting firm grow revenue by 40%.
                    </p>
                </div>

                <div className="absolute left-[79.5%] top-1/2 -translate-y-1/2 rounded-sm w-3 h-3 bg-[#0080FF] z-10" ref={addToNodes}></div>
                <div className="absolute left-[79.5%] top-[50%] w-0 h-0" ref={addToText}>
                    <div className="w-[2px] h-42 bg-[#0080FF] absolute left-[5px] top-2"></div>
                    <div className="w-20 h-[2px] bg-[#0080FF] absolute right-[-6px] top-[174px]"></div>
                    <p className="absolute right-[85px] top-[140px] text-[#0080FF] text-xl font-serif italic w-[22rem] text-right leading-tight">
                        Founded Wendigo Advisors to bring CIO-level expertise to mid-market healthcare organizations.
                    </p>
                </div>

            </div>
            <div ref={mobileContainerRef} className="relative w-full md:hidden h-[850px] px-6 pb-24">
                <svg className="absolute left-1/2 -translate-x-1/2 top-0 h-[800px] w-[60px] overflow-visible" viewBox="0 0 60 800" preserveAspectRatio="none">
                    <line x1="30" y1="0" x2="30" y2="800" stroke="#0080FF" strokeWidth="2" strokeOpacity="0.6" />
                    <path ref={mobileWave1Ref} d="M 30 0 Q 60 50 30 100 T 30 200 T 30 300 T 30 400 T 30 500 T 30 600 T 30 700 T 30 800" fill="none" stroke="#0080FF" strokeWidth="1.5" strokeOpacity="0.8" />
                    <path ref={mobileWave2Ref} d="M 30 0 Q 0 50 30 100 T 30 200 T 30 300 T 30 400 T 30 500 T 30 600 T 30 700 T 30 800" fill="none" stroke="#0080FF" strokeWidth="1.5" strokeOpacity="0.6" strokeDasharray="6 6" />
                </svg>
                <div className="absolute top-[100px] w-full left-0">
                    <div ref={addToMobileNodes} className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-[#0080FF] rounded-sm shadow-[0_0_10px_rgba(0,128,255,0.5)] z-20"></div>

                    <div ref={addToMobileText} className="absolute right-[50%] mr-10 -translate-y-1/2 w-[35%] text-right">
                        <p className="text-[#0080FF] text-sm font-serif italic leading-tight">
                            Led engineering division at healthcare software vendors (QCSI, TriZetto).
                        </p>
                    </div>

                    <div className="absolute right-[50%] mr-[6px] -translate-y-1/2 w-8 h-[2px] bg-[#0080FF]"></div>
                </div>

                <div className="absolute top-[300px] w-full left-0">
                    <div ref={addToMobileNodes} className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-[#0080FF] rounded-sm shadow-[0_0_10px_rgba(0,128,255,0.5)] z-20"></div>

                    <div ref={addToMobileText} className="absolute left-[50%] ml-10 -translate-y-1/2 w-[35%] text-left">
                        <p className="text-[#0080FF] text-sm font-serif italic leading-tight">
                            Served as Interim/Full-time CIO for multiple healthcare organizations.
                        </p>
                    </div>
                    <div className="absolute left-[50%] ml-[6px] -translate-y-1/2 w-8 h-[2px] bg-[#0080FF]"></div>
                </div>
                <div className="absolute top-[500px] w-full left-0">
                    <div ref={addToMobileNodes} className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-[#0080FF] rounded-sm shadow-[0_0_10px_rgba(0,128,255,0.5)] z-20"></div>

                    <div ref={addToMobileText} className="absolute right-[50%] mr-10 -translate-y-1/2 w-[35%] text-right">
                        <p className="text-[#0080FF] text-sm font-serif italic leading-tight">
                            Helped a consulting firm grow revenue by 40%.
                        </p>
                    </div>
                    <div className="absolute right-[50%] mr-[6px] -translate-y-1/2 w-8 h-[2px] bg-[#0080FF]"></div>
                </div>
                <div className="absolute top-[700px] w-full left-0">
                    <div ref={addToMobileNodes} className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-[#0080FF] rounded-sm shadow-[0_0_10px_rgba(0,128,255,0.5)] z-20"></div>
                    <div ref={addToMobileText} className="absolute left-[50%] ml-10 -translate-y-1/2 w-[35%] text-left">
                        <p className="text-[#0080FF] text-sm font-serif italic leading-tight">
                            Founded Wendigo Advisors to bring CIO-level expertise to mid-market healthcare organizations.
                        </p>
                    </div>
                    <div className="absolute left-[50%] ml-[6px] -translate-y-1/2 w-8 h-[2px] bg-[#0080FF]"></div>
                </div>
            </div>
        </div>
    );
}