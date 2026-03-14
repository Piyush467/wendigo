import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);


export default function AdvisorSection() {
    const containerRef = useRef(null);
    const container2Ref = useRef(null);
    const lineRef = useRef(null);
    const line2Ref = useRef(null);
    const gapRef = useRef(null);
    const headingRef = useRef(null);
    const contentRef = useRef(null);
    const mobileContainerRef = useRef(null);
    const mobileGapRef = useRef(null);
    const mobileHeadingRef = useRef(null);
    const mobileContentRef = useRef(null);

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 95%",
                end: "top top+=30%",
                scrub: 1,
            }
        });

        const tl2 = gsap.timeline({
            scrollTrigger: {
                trigger: container2Ref.current,
                start: "top top-=10%",
                end: "bottom bottom-=40%",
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

        if (line2Ref.current) {
            const length = line2Ref.current.getTotalLength();
            tl2.fromTo(line2Ref.current,
                { strokeDashoffset: length, strokeDasharray: length },
                { strokeDashoffset: 0, duration: 1, ease: "none" },
                "-=0"
            );
        }

        const textTl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 60%",
                toggleActions: "play none none reverse"
            }
        });

        const gapSplit = new SplitType(gapRef.current, { types: 'chars' });
        const headingSplit = new SplitType(headingRef.current, { types: 'words,lines' });

        textTl.from(gapSplit.chars, {
            y: 20,
            opacity: 0,
            stagger: 0.05,
            duration: 0.8,
            ease: "back.out(1.7)"
        });

        textTl.from(headingSplit.words, {
            y: 30,
            opacity: 0,
            stagger: 0.05,
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.4");

        textTl.from(contentRef.current.children, {
            y: 20,
            opacity: 0,
            stagger: 0.2,
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.4");

        // Mobile Animation
        const mobileTl = gsap.timeline({
            scrollTrigger: {
                trigger: mobileContainerRef.current,
                start: "top 60%",
                toggleActions: "play none none reverse"
            }
        });

        const mobileGapSplit = new SplitType(mobileGapRef.current, { types: 'chars' });
        const mobileHeadingSplit = new SplitType(mobileHeadingRef.current, { types: 'words,lines' });

        mobileTl.from(mobileGapSplit.chars, {
            y: 20,
            opacity: 0,
            stagger: 0.05,
            duration: 0.8,
            ease: "back.out(1.7)"
        });

        mobileTl.from(mobileHeadingSplit.words, {
            y: 30,
            opacity: 0,
            stagger: 0.05,
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.4");

        mobileTl.from(mobileContentRef.current.children, {
            y: 20,
            opacity: 0,
            stagger: 0.2,
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.4");

    }, { scope: containerRef, scope2: mobileContainerRef });

    const pathD = "M 1500 0 L 1070.5 0 L 1070.5 148 L 1070.5 148 L 950 148";
    const path2D = "M 86 420 L 86 1000";
    return (
        <>
            <div className="hidden md:block relative min-h-screen w-full">
                <svg ref={containerRef} className="w-full h-full pointer-events-none overflow-visible hidden md:block" viewBox="0 0 1152 800" preserveAspectRatio="none">
                    <path
                        ref={lineRef}
                        d={pathD}
                        fill="none"
                        stroke="#0080FF"
                        strokeWidth="1.5"
                        strokeOpacity="1"
                    />
                </svg>

                <svg ref={container2Ref} className="absolute top-0 right-0 w-full h-full pointer-events-none hidden md:block" viewBox="0 0 1152 800" preserveAspectRatio="none">
                    <path
                        ref={line2Ref}
                        d={path2D}
                        fill="none"
                        stroke="#000000"
                        strokeWidth="1.5"
                        strokeOpacity="1"
                    />
                </svg>

                <div className="absolute top-20 right-[25%] w-full h-full">
                    <svg className='relative' width="90%" height="80%" viewBox="0 0 615 863" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M173.5 0.5C417.068 0.5 614.5 193.476 614.5 431.5C614.5 669.524 417.068 862.5 173.5 862.5C-70.0684 862.5 -267.5 669.524 -267.5 431.5C-267.5 193.476 -70.0684 0.5 173.5 0.5Z" stroke="#0080FF" stroke-opacity="0.2" />
                        <circle cx="135.5" cy="432.5" r="383" stroke="#0080FF" stroke-opacity="0.3" />
                        <circle cx="99.5" cy="431.5" r="319.5" fill="url(#paint0_radial_212_331)" fill-opacity="0.2" />
                        <circle cx="99.5" cy="431.5" r="319" stroke="#0080FF" stroke-opacity="0.4" />
                        <defs>
                            <radialGradient id="paint0_radial_212_331" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(99.5 431.5) rotate(90) scale(319.5)">
                                <stop stop-color="#0080FF" stop-opacity="0" />
                                <stop offset="1" stop-color="#0080FF" />
                            </radialGradient>
                        </defs>
                    </svg>
                    <div className='absolute z-10 top-[36%] left-[30%]'>
                        <svg width="79" height="63" viewBox="0 0 79 63" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M78.6155 2.58654C78.5779 1.94435 78.3059 1.33829 77.8511 0.883424C77.3962 0.428554 76.7901 0.156546 76.148 0.119043C59.1642 -0.865332 45.5273 4.29935 39.667 13.9725C35.7951 20.3676 35.8017 28.1344 39.6145 35.5434C37.4443 38.1269 35.8582 41.1491 34.965 44.4028L29.6264 39.0445C32.1923 33.6862 32.0939 28.1015 29.2983 23.4619C24.967 16.312 14.969 12.4795 2.55607 13.2079C1.91388 13.2455 1.30782 13.5175 0.852952 13.9723C0.398082 14.4272 0.126075 15.0333 0.0885717 15.6754C-0.643147 28.0884 3.19263 38.0864 10.3425 42.4176C12.7019 43.8592 15.4132 44.6221 18.1781 44.6226C20.8618 44.5896 23.5038 43.9538 25.9087 42.7622L34.1119 50.9653V60.3726C34.1119 61.0688 34.3884 61.7365 34.8807 62.2288C35.373 62.7211 36.0407 62.9976 36.7369 62.9976C37.433 62.9976 38.1007 62.7211 38.593 62.2288C39.0853 61.7365 39.3619 61.0688 39.3619 60.3726V50.6962C39.3502 46.5202 40.7713 42.4665 43.388 39.2119C46.7642 40.9763 50.5086 41.9205 54.3178 41.9681C58.0006 41.98 61.615 40.9739 64.762 39.0609C74.4351 33.2072 79.613 19.5703 78.6155 2.58654ZM13.0495 37.9289C8.01607 34.8806 5.16795 27.6651 5.23685 18.3726C14.5294 18.2939 21.7448 21.1519 24.7931 26.1853C26.3845 28.8103 26.6437 31.8717 25.6003 35.025L17.5908 27.0154C17.0945 26.5439 16.4336 26.285 15.7491 26.2937C15.0646 26.3025 14.4106 26.5783 13.9266 27.0624C13.4425 27.5464 13.1667 28.2004 13.158 28.8849C13.1492 29.5694 13.4082 30.2303 13.8797 30.7265L21.8892 38.7361C18.7359 39.7795 15.6778 39.5203 13.0495 37.9289ZM62.0419 34.5755C57.645 37.2365 52.477 37.44 47.227 35.2317L64.844 17.6114C65.3156 17.1151 65.5745 16.4543 65.5658 15.7698C65.557 15.0853 65.2812 14.4313 64.7971 13.9472C64.3131 13.4632 63.6591 13.1873 62.9746 13.1786C62.2901 13.1698 61.6292 13.4288 61.133 13.9003L43.5126 31.4976C41.2945 26.2476 41.4947 21.0764 44.1689 16.6828C48.7429 9.13592 59.5908 4.92936 73.4803 5.2542C73.7953 19.1404 69.5953 30.0014 62.0419 34.5755Z" fill="#0080FF" />
                        </svg>
                    </div>
                </div>
                <div ref={gapRef} className="absolute flex flex-row items-center justify-center top-[16%] right-[18%] text-5xl text-[#000000] serif-font">02. <span className='text-base uppercase font-sf ml-2'>THE GAP</span></div>
                <div ref={contentRef} className='absolute top-[35%] left-[45%] max-w-xl flex flex-col gap-3'>
                    <h2 ref={headingRef} className='text-6xl serif-font'>Why I Started Wendigo Advisors.</h2>
                    <p className='text-xl text-[#00000080] leading-[1.1] mt-5'>Mid-market healthcare organizations face the same IT challenges as large enterprises, security risks, compliance pressure, legacy systems, cultural friction.</p>
                    <p className='text-xl text-[#00000080] leading-[1.1]'>But can't afford a $250K+ full-time CIO.</p>
                    <p className='text-xl text-[#00000080] leading-[1.1]'>I founded Wendigo Advisors to fill that gap: CIO-level strategic leadership without the full-time commitment.</p>
                </div>
            </div>


            <div ref={mobileContainerRef} className="flex flex-col items-start justify-center py-20 px-6 md:hidden relative h-full w-full">
                <div ref={mobileGapRef} className="flex flex-row items-center justify-center text-5xl text-[#000000] serif-font">02. <span className='text-base uppercase font-sf ml-2'>THE GAP</span></div>
                <div ref={mobileContentRef} className='max-w-xl flex flex-col gap-3 mt-16'>
                    <h2 ref={mobileHeadingRef} className='text-5xl serif-font'>Why I Started Wendigo Advisors.</h2>
                    <p className='text-lg text-[#00000080] leading-[1.1] mt-5'>Mid-market healthcare organizations face the same IT challenges as large enterprises, security risks, compliance pressure, legacy systems, cultural friction.</p>
                    <p className='text-lg text-[#00000080] leading-[1.1]'>But can't afford a $250K+ full-time CIO.</p>
                    <p className='text-lg text-[#00000080] leading-[1.1]'>I founded Wendigo Advisors to fill that gap: CIO-level strategic leadership without the full-time commitment.</p>
                </div>
            </div>
        </>
    );
}