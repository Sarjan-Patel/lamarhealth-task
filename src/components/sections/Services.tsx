import { useRef, useEffect } from 'react';
import { gsap } from '../../lib/gsap';

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Ensure elements are visible by default
    if (headerRef.current) {
      Array.from(headerRef.current.children).forEach((child) => {
        (child as HTMLElement).style.opacity = '1';
      });
    }

    const ctx = gsap.context(() => {
      // Animate header on scroll
      gsap.from(headerRef.current?.children || [], {
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="services" className="pt-8 sm:pt-12 md:pt-16 pb-6 sm:pb-8 md:pb-10 bg-gray-50 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20">
        {/* Section header */}
        <div ref={headerRef} className="grid lg:grid-cols-12 gap-4 sm:gap-6 md:gap-8">
          <div className="lg:col-span-5">
            <span className="text-xs text-gray-400 uppercase tracking-widest">What we do</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mt-2 sm:mt-3 leading-[1.1]">
              Four steps.
              <br />
              <span className="text-gray-400">Zero hassle.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 flex items-end mt-4 lg:mt-0">
            <p className="text-sm sm:text-base md:text-lg text-gray-500 font-light">
              We handle the tedious parts of prior authorization so your team can focus on patients, not paperwork.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
