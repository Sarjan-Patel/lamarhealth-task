import { useRef, useEffect } from 'react';
import { gsap } from '../../lib/gsap';

const steps = [
  {
    number: '01',
    title: 'Upload',
    description: 'Drop your documents. We take it from here.',
  },
  {
    number: '02',
    title: 'Analyze',
    description: 'AI reads the policy. Extracts requirements.',
  },
  {
    number: '03',
    title: 'Fill',
    description: 'Forms populate. Gaps flagged instantly.',
  },
  {
    number: '04',
    title: 'Track',
    description: 'Monitor progress. Get real-time updates.',
  },
];

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Ensure elements are visible by default
    if (headerRef.current) {
      headerRef.current.style.opacity = '1';
    }
    if (stepsRef.current) {
      Array.from(stepsRef.current.children).forEach((child) => {
        (child as HTMLElement).style.opacity = '1';
      });
    }
    if (ctaRef.current) {
      ctaRef.current.style.opacity = '1';
    }

    const ctx = gsap.context(() => {
      // Animate header
      gsap.from(headerRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      });

      // Animate steps with stagger
      gsap.from(stepsRef.current?.children || [], {
        y: 60,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: stepsRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      });

      // Animate CTA
      gsap.from(ctaRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ctaRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="how-it-works" className="py-12 sm:py-16 md:py-24 lg:py-40 bg-gray-900 relative overflow-hidden">
      {/* Gradient orbs */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[600px] md:h-[600px] translate-x-1/2 -translate-y-1/2">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-500/20 to-transparent rounded-full blur-3xl"></div>
      </div>
      <div className="absolute bottom-0 left-0 w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] md:w-[400px] md:h-[400px] -translate-x-1/2 translate-y-1/2">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary-500/20 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 relative">
        {/* Header */}
        <div ref={headerRef} className="mb-12 sm:mb-16 md:mb-20 lg:mb-32">
          <span className="text-xs text-gray-500 uppercase tracking-widest">The process</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-3 sm:mt-4 leading-[1.1]">
            Simple by design
          </h2>
        </div>

        {/* Steps */}
        <div className="relative">
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-px bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800"></div>

          <div ref={stepsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-4">
            {steps.map((step, index) => (
              <div key={step.number} className="relative group">
                <div className="relative z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center mb-4 sm:mb-6 lg:mb-8 group-hover:bg-accent-500 group-hover:border-accent-500 transition-all duration-300">
                  <span className="text-xs sm:text-sm font-medium text-gray-400 group-hover:text-gray-900 transition-colors">
                    {step.number}
                  </span>
                </div>

                <div className="space-y-2 sm:space-y-3">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-400 font-light leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-full -translate-y-1/2 -translate-x-1/2 z-20">
                    <svg className="w-4 h-4 text-gray-700" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div ref={ctaRef} className="mt-12 sm:mt-16 md:mt-20 lg:mt-32 pt-8 sm:pt-12 border-t border-gray-800">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6">
            <p className="text-base sm:text-lg text-gray-400 font-light max-w-md">
              Ready to see it in action? Check out our Evenity PA checklist below.
            </p>
            <button
              onClick={() => document.querySelector('#checklist')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center text-accent-500 font-medium group text-sm sm:text-base"
            >
              <span>View checklist</span>
              <svg className="w-4 h-4 sm:w-5 sm:h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
