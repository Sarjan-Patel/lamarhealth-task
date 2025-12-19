import { useRef, useEffect } from 'react';
import { gsap } from '../../lib/gsap';

const capabilities = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: 'Document Processing',
    description: 'Extract and structure data from any source',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: 'AI Policy Analysis',
    description: 'Understand payer requirements automatically',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Automated Submission',
    description: 'Submit forms with real-time validation',
  },
];

export function ImageGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Ensure elements are visible by default
    if (gridRef.current) {
      Array.from(gridRef.current.children).forEach((child) => {
        (child as HTMLElement).style.opacity = '1';
      });
    }

    const ctx = gsap.context(() => {
      // Animate grid items with stagger
      const gridItems = gridRef.current?.children;
      if (gridItems) {
        gsap.from(gridItems, {
          y: 40,
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-12 sm:py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20">
        {/* Section header */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <span className="text-xs text-gray-400 uppercase tracking-widest">Platform Capabilities</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 sm:mt-4 mb-4 sm:mb-6">
            Everything you need
            <br />
            <span className="text-gray-400 font-light">in one platform</span>
          </h2>
        </div>

        {/* Capabilities grid */}
        <div ref={gridRef} className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12">
          {capabilities.map((capability, index) => (
            <div
              key={index}
              className="group bg-gray-50 rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-gray-100 hover:border-accent-500/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-gray-700 mb-4 sm:mb-6 group-hover:bg-accent-500 group-hover:text-white group-hover:border-accent-500 transition-all duration-300">
                {capability.icon}
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">
                {capability.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                {capability.description}
              </p>
            </div>
          ))}
        </div>

        {/* Trust indicators */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-primary-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-primary-100 text-center">
            <p className="text-2xl sm:text-3xl font-bold text-primary-700 mb-1 sm:mb-2">200+</p>
            <p className="text-xs sm:text-sm text-gray-600">Care teams</p>
          </div>
          <div className="bg-accent-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-accent-100 text-center">
            <p className="text-2xl sm:text-3xl font-bold text-accent-600 mb-1 sm:mb-2">24/7</p>
            <p className="text-xs sm:text-sm text-gray-600">Automated processing</p>
          </div>
          <div className="bg-gray-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-gray-100 text-center">
            <p className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">42</p>
            <p className="text-xs sm:text-sm text-gray-600">Health systems</p>
          </div>
        </div>
      </div>
    </section>
  );
}
