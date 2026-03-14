import { useState, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef(null);
    const menuRef = useRef(null);
    const navLinksRef = useRef(null);
    const tlRef = useRef(null);

    const location = useLocation();

    const links = [
        { path: '/', label: 'Home' },
        { path: '/about', label: 'About' },
        { path: '/blog', label: 'Article' },
        { path: 'https://calendly.com/brian_damiani/working-session-30-min', label: 'Contact' }
    ];

    const activeLink = links.find(l => l.path === location.pathname) || { label: 'Home' };
    const visibleLinks = links.filter(l => l.path !== location.pathname);

    useGSAP(() => {
        tlRef.current = gsap.timeline({ paused: true })
            .to(menuRef.current, {
                height: 170,
                borderRadius: 24,
                duration: 0.5,
                ease: 'power3.inOut'
            }, 0)

            .to('.icon-menu', { opacity: 0, rotate: 90, duration: 0.3, ease: 'power2.inOut' }, 0.1)
            .to('.icon-x', { opacity: 1, rotate: 0, duration: 0.3, ease: 'power2.inOut' }, 0.1)

            .to(navLinksRef.current, {
                autoAlpha: 1,
                duration: 0.3,
                ease: 'power2.out'
            }, 0.3)
            .from('.nav-link', {
                y: 10,
                opacity: 0,
                stagger: 0.05,
                duration: 0.3
            }, 0.4);

    }, { scope: containerRef });

    const toggleMenu = () => {
        if (!isOpen) {
            tlRef.current.play();
        } else {
            tlRef.current.reverse();
        }
        setIsOpen(!isOpen);
    };

    return (
        <nav ref={containerRef} className="absolute w-full max-w-[23rem] md:max-w-xl 2xl:max-w-2xl mx-auto top-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center">
            <div className={`w-full relative z-50 flex items-center justify-between px-2 py-2 ${location.pathname === '/about' ? 'bg-[#FFFFFF1F]' : 'bg-[#FFFFFF26]'} backdrop-blur-md ${location.pathname === '/about' ? 'border-[0.1px] border-[#3d87fed3]' : 'border-[0.1px] border-[#D0D5DD]'} shadow-2xs rounded-full min-h-[64px]`}>
                <Link to="/" title="Brian W. Damiani - Home" aria-label="Return to Brian W. Damiani Homepage" className={`serif-font italic text-xl md:text-3xl pl-6 tracking-wide ${location.pathname === '/about' ? 'text-white' : 'text-[#000000]'}`}>
                    Brian.W.Damiani
                </Link>

                <div
                    ref={menuRef}
                    className="absolute top-2 right-2 bg-[#0080FF] text-white rounded-4xl overflow-hidden flex flex-col cursor-pointer shadow-lg origin-top-right z-60"
                    style={{ width: 'auto', height: '48px' }}
                >
                    <div
                        onClick={toggleMenu}
                        className="flex items-center justify-between px-5 h-[48px] shrink-0 min-w-[120px] gap-4"
                    >
                        <span className="font-medium text-lg pointer-events-none">{activeLink.label}</span>
                        <div className="w-5 h-5 relative flex items-center justify-center">
                            <Menu className="icon-menu absolute w-5 h-5 text-white" />
                            <X className="icon-x absolute w-5 h-5 text-white opacity-0 -rotate-90" />
                        </div>
                    </div>

                    <div ref={navLinksRef} className="flex flex-col px-2 pb-4 opacity-0 invisible w-full">
                        {visibleLinks.map((link, index) => (
                            <Link
                                key={index}
                                to={link.path}
                                title={`Navigate to ${link.label}`}
                                aria-label={`Navigate to ${link.label}`}
                                className="nav-link px-3 py-1 text-white rounded-xl transition-colors text-lg font-medium block"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </nav >
    );
}
