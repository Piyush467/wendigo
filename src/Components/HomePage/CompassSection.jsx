import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function CompassSection() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const item1s = gsap.utils.toArray(".principle-item-1");
      const item2s = gsap.utils.toArray(".principle-item-2");
      const item3s = gsap.utils.toArray(".principle-item-3");
      const allItems = [...item1s, ...item2s, ...item3s];

      gsap.set(allItems, {
        x: "40vh",
        transformOrigin: "-40vh center",
        rotation: 90,
        opacity: 0,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=266%",
          scrub: 1,
          pin: true,
        },
      });

      tl.to(
        ".compass-wrapper",
        {
          rotation: -90,
          ease: "none",
          duration: 4,
        },
        0,
      );

      const angleStep = 45;

      tl.fromTo(
        ".principle-item-1",
        { rotation: angleStep, opacity: 0 },
        { rotation: 0, opacity: 1, ease: "none", duration: 1 },
        0,
      );
      tl.fromTo(
        ".principle-text-1",
        { rotation: -angleStep },
        { rotation: 0, ease: "none", duration: 1 },
        0,
      );

      tl.to(
        ".principle-item-1",
        { rotation: -angleStep, opacity: 0, ease: "none", duration: 1 },
        1,
      );
      tl.to(
        ".principle-text-1",
        { rotation: angleStep, ease: "none", duration: 1 },
        1,
      );

      tl.fromTo(
        ".principle-item-2",
        { rotation: angleStep, opacity: 0 },
        { rotation: 0, opacity: 1, ease: "none", duration: 1 },
        1,
      );
      tl.fromTo(
        ".principle-text-2",
        { rotation: -angleStep },
        { rotation: 0, ease: "none", duration: 1 },
        1,
      );

      tl.to(
        ".principle-item-2",
        { rotation: -angleStep, opacity: 0, ease: "none", duration: 1 },
        2,
      );
      tl.to(
        ".principle-text-2",
        { rotation: angleStep, ease: "none", duration: 1 },
        2,
      );

      tl.fromTo(
        ".principle-item-3",
        { rotation: angleStep, opacity: 0 },
        { rotation: 0, opacity: 1, ease: "none", duration: 1 },
        2,
      );
      tl.fromTo(
        ".principle-text-3",
        { rotation: -angleStep },
        { rotation: 0, ease: "none", duration: 1 },
        2,
      );

      tl.to(
        ".principle-item-3",
        { rotation: -angleStep, opacity: 0, ease: "none", duration: 1 },
        3,
      );
      tl.to(
        ".principle-text-3",
        { rotation: angleStep, ease: "none", duration: 1 },
        3,
      );
    },
    { scope: containerRef },
  );

  return (
    <div ref={containerRef} className="w-full h-full relative">
      <div className="h-screen w-full relative bg-[#FAF9F6] overflow-hidden hidden md:flex items-center justify-start">
        <div className="absolute top-0 left-0 w-full h-[25%] bg-linear-to-b from-[#FFFFFF] via-[#FFFFFF] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-full h-[25%] bg-linear-to-t from-[#FFFFFF] via-[#FFFFFF] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 h-full w-[25%] bg-linear-to-r from-[#FFFFFF] to-transparent z-20 pointer-events-none"></div>
        <div
          className="absolute z-0 hidden lg:flex left-[5%] lg:-left-[10%] xl:left-[10%] w-[80vh] h-[80vh] rounded-full border-2 border-black compass-mask"
          style={{ clipPath: "polygon(50% 0, 100% 0, 100% 100%, 50% 100%)" }}
        ></div>

        <div className="absolute top-1/2 -left-[25%] lg:-left-[20%] xl:left-[1%] -translate-y-1/2 w-[100vh] h-screen flex items-center justify-center z-20 compass-title">
          <h2 className="serif-font italic text-4xl lg:text-5xl text-[#1a1a1a] leading-tight text-center">
            Healthcare IT Leadership <br /> Principles.
          </h2>
        </div>

        <div className="absolute top-1/2 -left-[30%] lg:-left-[20%] xl:left-[1%] -translate-y-1/2 w-[100vh] h-screen flex items-center justify-center">
          <div className="compass-wrapper relative w-full h-full inset-0 flex items-center justify-center">
            <img
              src="Images/Direction.webp"
              className="w-full h-full scale-110 xl:scale-125 z-10 origin-center"
              alt="Direction Compass for Healthcare IT Strategy"
              title="Navigating Healthcare IT Strategy with Fractional CIO Leadership"
            />
          </div>

          <div className="principle-item-1 absolute top-1/2 right-[1%] lg:-right-[5%] xl:-right-[10%] 2xl:-right-[18%] w-[400px] -translate-y-1/2 origin-left">
            <div className="principle-text-1 flex flex-col gap-2 relative">
              <div className="absolute compass-hypen hidden lg:flex -left-8 lg:-left-16 top-1/2 w-6 lg:w-12 h-[2px] bg-black"></div>
              <h3 className="serif-font text-xl md:text-2xl lg:text-4xl 2xl:text-5xl text-black">
                Culture Drives Strategy
              </h3>
              <p className="text-[#000000A3] leading-[1.1] text-base lg:text-2xl font-medium">
                Teams succeed when people align first, not technology.
              </p>
            </div>
          </div>

          <div className="principle-item-2 absolute top-1/2 right-[1%] lg:-right-[5%] xl:-right-[10%] 2xl:-right-[18%] w-[400px] -translate-y-1/2 origin-left">
            <div className="principle-text-2 flex flex-col gap-2 relative">
              <div className="absolute compass-hypen hidden lg:flex -left-8 lg:-left-16 top-1/2 w-6 lg:w-12 h-[2px] bg-black"></div>
              <h3 className="serif-font text-xl md:text-2xl lg:text-4xl 2xl:text-5xl text-black">
                Clarity Over Complexity
              </h3>
              <p className="text-[#000000A3] leading-[1.1] text-base lg:text-2xl font-medium">
                Clear, simple insight leads to confident decisions.
              </p>
            </div>
          </div>

          <div className="principle-item-3 absolute top-1/2 right-[1%] lg:-right-[5%] xl:-right-[10%] 2xl:-right-[25%] w-[400px] 2xl:w-[450px] -translate-y-1/2 origin-left">
            <div className="principle-text-3 flex flex-col gap-2 relative">
              <div className="absolute compass-hypen hidden lg:flex -left-8 lg:-left-16 top-1/2 w-6 lg:w-12 h-[2px] bg-black"></div>
              <h3 className="serif-font text-xl md:text-2xl lg:text-4xl 2xl:text-5xl text-black opacity-80">
                Technology Serves Business
              </h3>
              <p className="text-[#000000A3] lg:w-auto leading-[1.1] text-base lg:text-2xl font-medium">
                Technology works only when tied directly to business goals.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="h-screen w-full relative bg-[#FAF9F6] overflow-hidden flex md:hidden flex-col items-center justify-center">
        <div className="absolute top-0 left-0 w-full h-[30%] bg-gradient-to-b from-[#FFFFFF] via-[#FFFFFF] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-full h-[30%] bg-gradient-to-t from-[#FFFFFF] via-[#FFFFFF] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-[10%] md:top-1/2 md:left-0 md:-translate-y-1/2 w-full md:w-[100vh] flex items-center justify-center z-20 pointer-events-none">
          <h2 className="serif-font italic text-4xl md:text-5xl lg:text-6xl 2xl:text-7xl text-[#1a1a1a] leading-tight text-center">
            Healthcare IT Leadership <br /> Principles.
          </h2>
        </div>
        <div className="absolute top-1/2 -left-[35%] sm:-left-[30%] -translate-x-1/2 -translate-y-1/2 w-[100vh] h-[100vh] flex items-center justify-center pointer-events-none">
          <div className="compass-wrapper relative w-full h-full inset-0 flex items-center justify-center">
            <img
              src="Images/Direction.webp"
              className="w-[80%] h-auto object-contain z-10 origin-center opacity-80"
              alt="Direction Compass for Healthcare IT Strategy"
              title="Navigating Healthcare IT Strategy with Fractional CIO Leadership"
            />
          </div>

          <div className="principle-item-1 absolute top-1/2 left-[52%] -translate-x-1/2 -translate-y-1/2 w-[230px] md:w-[400px] flex items-center justify-center md:justify-start z-30 pointer-events-none">
            <div className="principle-text-1 flex flex-col gap-2 relative text-left">
              <h3 className="serif-font text-2xl md:text-4xl 2xl:text-5xl text-black">
                Culture Drives Strategy
              </h3>
              <p className="text-[#000000A3] leading-[1.2] text-sm md:text-lg 2xl:text-2xl font-medium">
                Teams succeed when people align first, not technology.
              </p>
            </div>
          </div>

          <div className="principle-item-2 absolute top-1/2 left-[52%] -translate-x-1/2 -translate-y-1/2 w-[230px] md:w-[400px] flex items-center justify-center md:justify-start z-30 pointer-events-none">
            <div className="principle-text-2 flex flex-col gap-2 relative text-left">
              <div className="hidden md:block absolute -left-16 top-1/2 w-12 h-[2px] bg-black"></div>
              <h3 className="serif-font text-2xl md:text-4xl 2xl:text-5xl text-black">
                Clarity Over Complexity
              </h3>
              <p className="text-[#000000A3] leading-[1.2] text-sm md:text-xl 2xl:text-2xl font-medium">
                Clear, simple insight leads to confident decisions.
              </p>
            </div>
          </div>

          <div className="principle-item-3 absolute top-1/2 left-[52%] -translate-x-1/2 -translate-y-1/2 w-[230px] md:w-[500px] flex items-center justify-center md:justify-start z-30 pointer-events-none">
            <div className="principle-text-3 flex flex-col gap-2 relative text-left">
              <div className="hidden md:block absolute -left-16 top-1/2 w-12 h-[2px] bg-black"></div>
              <h3 className="serif-font text-2xl md:text-4xl 2xl:text-5xl text-black opacity-80">
                Technology Serves Business
              </h3>
              <p className="text-[#000000A3] leading-[1.2] text-sm md:text-lg 2xl:text-2xl font-medium">
                Technology works only when tied directly to business goals.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
