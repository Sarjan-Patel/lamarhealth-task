import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { gsap, ScrollTrigger } from '../../lib/gsap';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'PA Checklist', href: '#checklist' },
];

export function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const headerInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!headerRef.current || !headerInnerRef.current) return;

    // Create ScrollTrigger for header transformation
    ScrollTrigger.create({
      trigger: 'body',
      start: 'top top',
      end: '100px top',
      onUpdate: (self) => {
        const progress = self.progress;

        if (headerRef.current && headerInnerRef.current) {
          // Calculate margins based on screen size
          const isMobile = window.innerWidth < 640;
          const isTablet = window.innerWidth >= 640 && window.innerWidth < 1024;
          
          const baseMargin = isMobile ? 8 : isTablet ? 24 : 32;
          const margin = baseMargin + (progress * 16);
          
          // Smoothly animate header properties based on scroll progress
          // Make header float from all sides when scrolled
          gsap.to(headerRef.current, {
            top: `${progress * 16}px`,
            left: `${margin}px`,
            right: `${margin}px`,
            backgroundColor: `rgba(255, 255, 255, ${progress * 0.95})`,
            backdropFilter: progress > 0.1 ? `blur(${progress * 20}px)` : 'none',
            boxShadow: progress > 0.3
              ? `0 4px 30px rgba(0, 0, 0, ${progress * 0.1})`
              : 'none',
            borderRadius: `${progress * 24}px`,
            border: progress > 0.3
              ? '1px solid rgba(229, 231, 235, 0.5)'
              : '1px solid transparent',
            duration: 0.1,
            ease: 'none',
          });

          // Keep inner padding consistent
          gsap.to(headerInnerRef.current, {
            paddingTop: `${12 - progress * 2}px`,
            paddingBottom: `${12 - progress * 2}px`,
            duration: 0.1,
            ease: 'none',
          });
        }
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const scrollToSection = (href: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      // Wait for navigation, then scroll
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-50"
      style={{ backgroundColor: 'transparent' }}
    >
      <div
        ref={headerInnerRef}
        className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 py-3 sm:py-4"
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button onClick={handleLogoClick} className="flex items-center group">
            <span className="text-lg sm:text-xl md:text-2xl font-light tracking-tight text-gray-800">
              <span className="inline-flex items-center">
                <span className="font-normal">L</span>
                <span className="font-normal">a</span>
                <span className="font-normal">m</span>
                <span className="font-normal">a</span>
                <span className="font-normal">r</span>
                <span className="ml-1 sm:ml-1.5 font-normal">Health</span>
              </span>
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="relative text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <button
            onClick={() => navigate('/process-pdf')}
            className="hidden md:flex items-center gap-2 bg-primary-900 hover:bg-primary-800 text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
          >
            Analyze Policy PDF
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>

          {/* Mobile Hamburger Menu - Only visible on mobile */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100/50 transition-colors"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`block h-[2px] bg-gray-700 transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-[9px]' : ''}`}></span>
              <span className={`block h-[2px] bg-gray-700 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block h-[2px] bg-gray-700 transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-[9px]' : ''}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        <nav className={`md:hidden overflow-hidden transition-all duration-300 ${isMobileMenuOpen ? 'max-h-96 pt-3' : 'max-h-0'}`}>
          <div className="flex flex-col space-y-1 bg-white/80 backdrop-blur-md rounded-2xl p-4 mt-2">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="text-left text-gray-700 hover:text-gray-900 hover:bg-gray-50 font-medium py-3 px-4 rounded-xl transition-colors"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => {
                navigate('/process-pdf');
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-2 bg-primary-900 hover:bg-primary-800 text-white font-medium py-3 px-4 rounded-xl transition-colors mt-2"
            >
              Analyze Policy PDF
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
