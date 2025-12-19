import { useRef, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/Button';
import { gsap } from '../../lib/gsap';

const features = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: 'Document Intake',
    description: 'Automatically extracts data from faxes, emails, and referrals',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    title: 'Policy Analysis',
    description: 'AI reads payer rules and identifies required criteria',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Auto-Submission',
    description: 'Forms are filled and submitted automatically',
  },
];

export function Hero() {
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Set initial visibility to prevent elements from being hidden
    if (headlineRef.current) headlineRef.current.style.opacity = '1';
    if (subtextRef.current) subtextRef.current.style.opacity = '1';
    if (ctaRef.current) ctaRef.current.style.opacity = '1';
    if (cardRef.current) cardRef.current.style.opacity = '1';

    const ctx = gsap.context(() => {
      // Initial animations on load
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from(headlineRef.current, {
        y: 60,
        opacity: 0,
        duration: 1,
      })
        .from(
          subtextRef.current,
          {
            y: 40,
            opacity: 0,
            duration: 0.8,
          },
          '-=0.6'
        )
        .from(
          ctaRef.current,
          {
            y: 30,
            opacity: 0,
            duration: 0.6,
          },
          '-=0.4'
        )
        .from(
          cardRef.current,
          {
            x: 50,
            opacity: 0,
            duration: 1,
          },
          '-=0.8'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="min-h-screen bg-gray-50 relative overflow-hidden">
      {/* Organic blob shapes */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] sm:w-[600px] sm:h-[600px] md:w-[800px] md:h-[800px] translate-x-1/3 -translate-y-1/4 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-500/30 via-accent-500/10 to-transparent rounded-full blur-3xl"></div>
      </div>
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[600px] md:h-[600px] -translate-x-1/2 translate-y-1/4 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary-500/20 via-primary-500/5 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 min-h-screen flex items-center relative pt-20 sm:pt-24 pb-8 sm:pb-12 z-0">
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center w-full">
          {/* Left content */}
          <div className="space-y-4 sm:space-y-6 md:space-y-8 relative z-10">
            {/* Headline */}
            <div ref={headlineRef} className="space-y-2">
              <h1 className="text-[clamp(2.5rem,7vw,5.5rem)] font-light text-gray-900 leading-[0.95] tracking-tight">
                Prior Auth
              </h1>
              <h1 className="text-[clamp(2.5rem,7vw,5.5rem)] font-bold text-gray-900 leading-[0.95] tracking-tight">
                Reimagined
              </h1>
              <div className="flex items-baseline gap-3 pt-2">
                <span className="text-lg text-gray-400 font-light">for</span>
                <span className="text-xl md:text-2xl text-primary-700 font-medium">Specialty Medications</span>
              </div>
            </div>

            {/* Subtext */}
            <p ref={subtextRef} className="text-base sm:text-lg md:text-xl text-gray-500 max-w-lg font-light leading-relaxed">
              Intelligent automation that reads policies, fills forms, and tracks approvals—so your team doesn't have to.
            </p>

            {/* CTAs */}
            <div ref={ctaRef} className="space-y-4">
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigate('/process-pdf')}
                className="group"
              >
                <span>Analyze Policy PDF</span>
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Button>
              <div className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-lg">
                <p className="font-medium text-gray-700 mb-1">AI-Powered Backend:</p>
                <p>
                  Our AI agent uses OCR.space API to extract text from PDFs, then leverages OpenAI's GPT-4 to analyze policy documents, identify approval requirements, and generate structured checklists automatically.
                </p>
              </div>
            </div>
          </div>

          {/* Right side - Feature showcase card */}
          <div ref={cardRef} className="relative w-full max-w-lg mx-auto lg:mx-0 mt-8 lg:mt-0">
            <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl shadow-gray-200/60 overflow-hidden border border-gray-100">
              {/* Card header */}
              <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-gray-100">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-2 h-2 rounded-full bg-accent-500"></div>
                  <span className="text-sm font-semibold text-gray-900">How It Works</span>
                </div>
                <p className="text-xs text-gray-500">Three simple steps to automate your prior authorization process</p>
              </div>

              {/* Card content */}
              <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
                {features.map((feature, index) => {
                  const isHovered = hoveredFeature === index;
                  return (
                    <div
                      key={index}
                      className={`group relative p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                        isHovered
                          ? 'bg-accent-500/5 border-accent-500/30 shadow-md'
                          : 'bg-gray-50 border-gray-100 hover:border-gray-200'
                      }`}
                      onMouseEnter={() => setHoveredFeature(index)}
                      onMouseLeave={() => setHoveredFeature(null)}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 ${
                            isHovered
                              ? 'bg-accent-500 text-white scale-110'
                              : 'bg-white text-gray-600 border border-gray-200'
                          }`}
                        >
                          {feature.icon}
                        </div>
                        <div className="flex-1 pt-0.5">
                          <h3
                            className={`text-sm font-semibold mb-1 transition-colors ${
                              isHovered ? 'text-gray-900' : 'text-gray-700'
                            }`}
                          >
                            {feature.title}
                          </h3>
                          <p
                            className={`text-xs leading-relaxed transition-colors ${
                              isHovered ? 'text-gray-600' : 'text-gray-500'
                            }`}
                          >
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Results summary - static */}
                <div className="pt-3 sm:pt-4 mt-3 sm:mt-4 border-t border-gray-100">
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    <div className="bg-primary-50 rounded-xl p-4 border border-primary-100">
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Time Saved</p>
                      <p className="text-xl font-bold text-primary-700">30 sec</p>
                      <p className="text-xs text-gray-400 mt-0.5">vs 20+ min manual</p>
                    </div>
                    <div className="bg-accent-50 rounded-xl p-4 border border-accent-100">
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Success Rate</p>
                      <p className="text-xl font-bold text-accent-600">97%</p>
                      <p className="text-xs text-gray-400 mt-0.5">auto-approved</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
