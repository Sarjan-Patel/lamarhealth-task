import { useRef, useEffect } from 'react';
import { gsap } from '../../lib/gsap';

const metrics = [
  { value: '97%', label: 'Reduction in staff time on PA tasks' },
  { value: '95%', label: 'Fewer errors in submissions' },
  { value: '30 sec', label: 'Average processing time per authorization' },
];

export function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Ensure elements are visible by default
    if (headerRef.current) {
      Array.from(headerRef.current.children).forEach((child) => {
        (child as HTMLElement).style.opacity = '1';
      });
    }
    if (metricsRef.current) {
      Array.from(metricsRef.current.children).forEach((child) => {
        (child as HTMLElement).style.opacity = '1';
      });
    }
    if (quoteRef.current) {
      quoteRef.current.style.opacity = '1';
    }

    const ctx = gsap.context(() => {
      // Animate header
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

      // Animate metrics
      gsap.from(metricsRef.current?.children || [], {
        y: 20,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: metricsRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      });

      // Animate quote
      gsap.from(quoteRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: quoteRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="pt-6 sm:pt-8 md:pt-12 pb-12 sm:pb-16 md:pb-20 bg-gray-50 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20">
        {/* Section header */}
        <div ref={headerRef} className="text-center mb-6 sm:mb-8 md:mb-10">
          <span className="text-xs text-gray-400 uppercase tracking-widest">Why Lamar Health</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-2 sm:mt-3 mb-3 sm:mb-4">
            Built for specialty pharmacies
            <br />
            <span className="text-gray-400 font-light">and infusion centers</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-500 max-w-2xl mx-auto font-light px-4">
            We understand the unique challenges of specialty medication workflows. Our platform is designed specifically to streamline your operations.
          </p>
        </div>

        {/* Metrics - subtle display */}
        <div ref={metricsRef} className="mb-8 sm:mb-10 md:mb-12">
          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 border border-gray-100">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
              {metrics.map((metric, index) => (
                <div key={index} className="text-center sm:text-left">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-1 sm:mb-2">
                    {metric.value}
                  </div>
                  <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Testimonial */}
        <div ref={quoteRef} className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 border border-gray-100">
            <div className="flex items-start gap-3 sm:gap-4 md:gap-6">
              <div className="flex-shrink-0">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-gray-200" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.996 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.984zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              <div className="flex-1">
                <blockquote className="text-base sm:text-lg md:text-xl font-light text-gray-700 leading-relaxed mb-3 sm:mb-4">
                  A 20-minute task now takes <span className="text-accent-600 font-medium">30 seconds</span>. Our team can focus on patient care instead of paperwork.
                </blockquote>
                <cite className="block text-xs sm:text-sm text-gray-500 not-italic">
                  <span className="font-medium text-gray-700">CloudRx</span>, Specialty Pharmacy Partner
                </cite>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
