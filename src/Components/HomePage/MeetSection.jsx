import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function MeetSection() {
    const containerRef = useRef(null);

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 95%",
                end: "top top+=30%",
                scrub: 1,
            }
        });
        const paths = gsap.utils.toArray('.meet-line-path');
        paths.forEach((path) => {
            const length = path.getTotalLength ? path.getTotalLength() : 1000;
            tl.fromTo(path,
                { strokeDashoffset: length, strokeDasharray: length },
                { strokeDashoffset: 0, duration: 1, ease: "none" },
                0
            );
        });
    }, { scope: containerRef });

    const pathD = "M 1900.5 0 L 1900.5 200 L 1900.5 200 L 1810.5 200";

    return (
        <section ref={containerRef} className="relative w-full h-full lg:h-screen">
            {/* Desktop Layout (Now triggers at LG - 1024px+) */}
            <div className="relative w-full h-full hidden lg:block">
                <svg className="absolute w-full h-full pointer-events-none overflow-visible hidden lg:block" viewBox="0 0 2000 800" preserveAspectRatio="none">
                    <path
                        className="meet-line-path"
                        d={pathD}
                        fill="none"
                        stroke="#0080FF"
                        strokeWidth="2"
                        strokeOpacity="1"
                    />
                </svg>
                <img src="Images/brianimage.webp" alt="Brian W. Damiani - Fractional Healthcare CIO and Health Plan IT Strategist" title="Brian W. Damiani - Healthcare CIO Advisory" className="absolute bottom-0 left-0 h-auto w-[52%]" />
                <div className='flex flex-col gap-2 justify-center items-end w-[50%] pt-[10%] ml-[40%]'>
                    <h2 className='text-6xl 2xl:text-8xl serif-font italic text-[#0080FF]'>Meet <span className='uppercase not-italic text-[black]'>Brian Damiani</span></h2>
                    <h4 className='serif-font italic text-4xl 2xl:text-6xl'>That journey above? <span className='font-serif not-italic text-[#0080FF]'>It's mine.</span></h4>
                    <p className='max-w-md 2xl:max-w-2xl text-end text-[#404040] leading-[1.2] text-xl 2xl:text-3xl mt-8'>
                        25+ years transforming healthcare IT. From engineering to leadership. From crisis management to strategic transformation. From building systems to building cultures. Today, he partners with healthcare organizations that need CIO-level expertise without the full-time commitment
                    </p>
                    <a href="/about">
                        <button className='group flex flex-row gap-2 px-7 py-4 text-base 2xl:text-xl cursor-pointer bg-[#0080FF1F] rounded-full items-center justify-center mt-2 text-[#0080FF] font-medium transition-all duration-300 active:scale-95'>
                            Know More
                            <svg className='transition-transform duration-300 group-hover:rotate-45 group-active:rotate-45' width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M13.5004 0.75V10.5C13.5004 10.6989 13.4214 10.8897 13.2807 11.0303C13.1401 11.171 12.9493 11.25 12.7504 11.25C12.5515 11.25 12.3607 11.171 12.2201 11.0303C12.0794 10.8897 12.0004 10.6989 12.0004 10.5V2.56031L1.28104 13.2806C1.14031 13.4214 0.94944 13.5004 0.750417 13.5004C0.551394 13.5004 0.360523 13.4214 0.219792 13.2806C0.0790615 13.1399 0 12.949 0 12.75C0 12.551 0.0790615 12.3601 0.219792 12.2194L10.9401 1.5H3.00042C2.8015 1.5 2.61074 1.42098 2.47009 1.28033C2.32943 1.13968 2.25042 0.948912 2.25042 0.75C2.25042 0.551088 2.32943 0.360322 2.47009 0.21967C2.61074 0.0790178 2.8015 0 3.00042 0H12.7504C12.9493 0 13.1401 0.0790178 13.2807 0.21967C13.4214 0.360322 13.5004 0.551088 13.5004 0.75Z" fill="#0080FF" />
                            </svg>
                        </button>
                    </a>
                </div>
            </div>

            {/* Mobile/Tablet Layout (Shows on everything smaller than LG) */}
            <div className="relative flex flex-col w-full h-full lg:hidden">
                <div className='flex flex-col gap-2 justify-end items-end w-full pt-20 px-6'>
                    <h2 className='text-4xl sm:text-5xl serif-font italic text-[#0080FF] text-right'>Meet <span className='uppercase not-italic text-[black]'>Brian Damiani</span></h2>
                    <h4 className='serif-font italic text-2xl sm:text-3xl text-right'>That journey above? <span className='font-serif not-italic text-[#0080FF]'>It's mine.</span></h4>
                    <p className='max-w-md text-end text-[#404040] leading-[1.2] text-md sm:text-lg mt-6'>
                        25+ years transforming healthcare IT. From engineering to leadership. From crisis management to strategic transformation. From building systems to building cultures. Today, he partners with healthcare organizations that need CIO-level expertise without the full-time commitment
                    </p>
                    <a href="/about">
                        <button className='group flex flex-row gap-2 px-7 py-4 text-sm cursor-pointer bg-[#0080FF1F] rounded-full items-center justify-center mt-2 text-[#0080FF] font-medium transition-all duration-300 active:scale-95'>
                            Know More
                            <svg className='transition-transform duration-300 group-hover:rotate-45 group-active:rotate-45' width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M13.5004 0.75V10.5C13.5004 10.6989 13.4214 10.8897 13.2807 11.0303C13.1401 11.171 12.9493 11.25 12.7504 11.25C12.5515 11.25 12.3607 11.171 12.2201 11.0303C12.0794 10.8897 12.0004 10.6989 12.0004 10.5V2.56031L1.28104 13.2806C1.14031 13.4214 0.94944 13.5004 0.750417 13.5004C0.551394 13.5004 0.360523 13.4214 0.219792 13.2806C0.0790615 13.1399 0 12.949 0 12.75C0 12.551 0.0790615 12.3601 0.219792 12.2194L10.9401 1.5H3.00042C2.8015 1.5 2.61074 1.42098 2.47009 1.28033C2.32943 1.13968 2.25042 0.948912 2.25042 0.75C2.25042 0.551088 2.32943 0.360322 2.47009 0.21967C2.61074 0.0790178 2.8015 0 3.00042 0H12.7504C12.9493 0 13.1401 0.0790178 13.2807 0.21967C13.4214 0.360322 13.5004 0.551088 13.5004 0.75Z" fill="#0080FF" />
                            </svg>
                        </button>
                    </a>
                </div>
                <img src="Images/brianimage.webp" alt="Brian W. Damiani - Fractional Healthcare CIO and Health Plan IT Strategist" title="Brian W. Damiani - Healthcare CIO Advisory" className="w-[55%] h-auto mt-1" />
            </div>
        </section>
    );
}