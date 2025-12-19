import { useState, useRef } from 'react';
import { Button } from '../ui/Button';

interface ChecklistItem {
  id: string;
  label: string;
  items?: ChecklistItem[];
}

const checklistData: ChecklistItem[] = [
  {
    id: 'eligibility',
    label: 'Patient Eligibility',
    items: [
      { id: 'age', label: 'Patient is at least 18 years of age' },
      { id: 'calcium', label: 'Receiving calcium and Vitamin D supplementation (if dietary intake inadequate)' },
      { id: 'no-hypocalcemia', label: 'Patient does NOT have hypocalcemia' },
      { id: 'no-mi', label: 'No myocardial infarction (MI) within the preceding year' },
      { id: 'no-stroke', label: 'No stroke within the preceding year' },
    ],
  },
  {
    id: 'diagnosis',
    label: 'Diagnosis Requirements',
    items: [
      { id: 'osteoporosis', label: 'Diagnosis of postmenopausal osteoporosis' },
      {
        id: 'high-risk',
        label: 'Patient is at HIGH RISK for fracture (one or more of):',
        items: [
          { id: 't-score', label: 'T-score ≤ -2.5 (spine, femoral neck, total hip, or distal 1/3 radius)' },
          { id: 'fragility', label: 'History of fragility/low-trauma fracture' },
          { id: 'frax', label: 'FRAX score: ≥20% major osteoporotic fracture risk OR ≥3% hip fracture risk' },
          { id: 'parent-hip', label: 'Parental history of hip fracture' },
          { id: 'low-bmi', label: 'Low BMI' },
          { id: 'ra', label: 'Rheumatoid arthritis' },
          { id: 'smoking', label: 'Current smoking' },
          { id: 'alcohol', label: 'Alcohol intake ≥3 drinks/day' },
          { id: 'glucocorticoids', label: 'History of oral glucocorticoids >5mg/day prednisone' },
        ],
      },
    ],
  },
  {
    id: 'prior-therapy',
    label: 'Prior Therapy Requirements',
    items: [
      { id: 'bisphosphonate', label: 'Trial and failure of oral bisphosphonate therapy' },
      { id: 'zoledronate', label: 'For very high risk: Trial and failure of zoledronate (Reclast), OR zoledronate is contraindicated' },
      { id: 'very-high-risk', label: 'Very high risk: recent fracture (within 12 months) OR fractures while on approved therapy' },
    ],
  },
  {
    id: 'contraindicated',
    label: 'Contraindicated Medications',
    items: [
      { id: 'no-prolia', label: 'NOT using Prolia (denosumab)' },
      { id: 'no-bisphosphonates', label: 'NOT using bisphosphonates' },
      { id: 'no-evista', label: 'NOT using Evista (raloxifene)' },
      { id: 'no-miacalcin', label: 'NOT using Miacalcin/Fortical (calcitonin nasal spray)' },
      { id: 'no-reclast', label: 'NOT using Reclast (zoledronic acid)' },
      { id: 'no-forteo', label: 'NOT using Forteo (teriparatide)' },
      { id: 'no-tymlos', label: 'NOT using Tymlos (abaloparatide)' },
    ],
  },
  {
    id: 'coverage',
    label: 'Coverage Limitations',
    items: [
      { id: 'lifetime', label: 'Total lifetime Evenity use: less than 12 months' },
      { id: 'dosing', label: 'Dosing: Maximum 210 billable units per month' },
      { id: 'duration', label: 'Duration: 12 monthly doses maximum' },
      { id: 'auth-period', label: 'Initial authorization: 12 months' },
      { id: 'no-renewal', label: 'Renewal: NOT available (one-time lifetime course)' },
    ],
  },
  {
    id: 'documentation',
    label: 'Documentation Required',
    items: [
      { id: 'demographics', label: 'Patient demographics' },
      { id: 'icd10', label: 'Diagnosis codes (ICD-10)' },
      { id: 'dexa', label: 'DEXA scan results with T-scores' },
      { id: 'frax-calc', label: 'FRAX calculator results (if applicable)' },
      { id: 'prev-treatments', label: 'List of previous osteoporosis treatments tried' },
      { id: 'bisphosphonate-doc', label: 'Documentation of bisphosphonate failure/intolerance' },
      { id: 'cv-history', label: 'Cardiovascular history (MI, stroke within 1 year)' },
      { id: 'supplement-status', label: 'Calcium/Vitamin D supplementation status' },
    ],
  },
];

interface CheckboxItemProps {
  item: ChecklistItem;
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  depth?: number;
}

function CheckboxItem({ item, checked, onToggle, depth = 0 }: CheckboxItemProps) {
  const hasChildren = item.items && item.items.length > 0;
  const isChecked = checked[item.id] || false;

  return (
    <div className={`${depth > 0 ? 'ml-4 sm:ml-6' : ''}`}>
      <label className="flex items-start gap-2 sm:gap-3 py-1.5 sm:py-2 cursor-pointer group">
        <div className="relative mt-0.5 flex-shrink-0">
          <input
            type="checkbox"
            checked={isChecked}
            onChange={() => onToggle(item.id)}
            className="sr-only peer"
          />
          <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-lg border-2 border-gray-300 peer-checked:border-accent-500 peer-checked:bg-accent-500 transition-all flex items-center justify-center">
            {isChecked && (
              <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
        </div>
        <span className={`text-xs sm:text-sm leading-relaxed transition-colors ${isChecked ? 'text-gray-400 line-through' : 'text-gray-600 group-hover:text-gray-900'}`}>
          {item.label}
        </span>
      </label>
      {hasChildren && (
        <div className="mt-1">
          {item.items!.map((child) => (
            <CheckboxItem
              key={child.id}
              item={child}
              checked={checked}
              onToggle={onToggle}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function EvenityChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>(
    Object.fromEntries(checklistData.map((section) => [section.id, true]))
  );
  const checklistRef = useRef<HTMLDivElement>(null);

  const toggleCheck = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSection = (id: string) => {
    setExpandedSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleDownloadPDF = async () => {
    const element = checklistRef.current;
    if (!element) return;

    const html2pdf = (await import('html2pdf.js')).default;

    const clone = element.cloneNode(true) as HTMLElement;
    clone.style.padding = '40px';
    clone.style.background = 'white';

    const opt = {
      margin: 10,
      filename: 'evenity-pa-checklist.pdf',
      image: { type: 'jpeg' as const, quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' as const },
    };

    html2pdf().set(opt).from(clone).save();
  };

  const checkedCount = Object.values(checked).filter(Boolean).length;
  const totalItems = checklistData.reduce((acc, section) => {
    const countItems = (items: ChecklistItem[]): number => {
      return items.reduce((sum, item) => sum + 1 + (item.items ? countItems(item.items) : 0), 0);
    };
    return acc + (section.items ? countItems(section.items) : 0);
  }, 0);

  return (
    <section id="checklist" className="py-12 sm:py-16 md:py-24 lg:py-40 bg-gray-50 relative">
      {/* Decorative elements */}
      <div className="absolute top-10 right-10 sm:top-20 sm:right-20 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-accent-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 sm:bottom-20 sm:left-20 w-24 h-24 sm:w-36 sm:h-36 md:w-48 md:h-48 bg-primary-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 relative z-10">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12 md:mb-16">
          <div className="lg:col-span-6">
            <span className="text-xs text-gray-400 uppercase tracking-widest">Live Demo</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3 sm:mt-4 leading-[1.1]">
              Evenity® PA
              <br />
              <span className="text-gray-400">Requirements</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 flex items-end mt-4 lg:mt-0">
            <p className="text-sm sm:text-base md:text-lg text-gray-500 font-light">
              This checklist shows how Lamar Health extracts approval criteria from payer policies automatically.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-4 sm:gap-6 md:gap-8">
          {/* Main checklist */}
          <div className="lg:col-span-8 order-2 lg:order-1">
            <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl shadow-gray-200/50 overflow-hidden" ref={checklistRef}>
              {/* Header bar */}
              <div className="px-4 sm:px-6 md:px-8 py-4 sm:py-6 border-b border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
                <div>
                  <h3 className="text-sm sm:text-base font-semibold text-gray-900">Prior Authorization Checklist</h3>
                  <p className="text-xs sm:text-sm text-gray-400 mt-1">Sources: Aetna, UHC, BCBS MI, Amerigroup</p>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <span className="text-xs sm:text-sm text-gray-400">{checkedCount}/{totalItems}</span>
                  <div className="flex-1 sm:flex-none w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-accent-500 rounded-full transition-all duration-300"
                      style={{ width: `${(checkedCount / totalItems) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Checklist sections */}
              <div className="divide-y divide-gray-100">
                {checklistData.map((section, index) => (
                  <div key={section.id} className="group">
                    <button
                      onClick={() => toggleSection(section.id)}
                      className="w-full px-4 sm:px-6 md:px-8 py-4 sm:py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                      aria-expanded={expandedSections[section.id]}
                    >
                      <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-0">
                        <span className="text-xs text-gray-300 font-medium flex-shrink-0">0{index + 1}</span>
                        <h4 className="text-sm sm:text-base font-medium text-gray-900 truncate">
                          {section.label}
                        </h4>
                      </div>
                      <svg
                        className={`w-4 h-4 sm:w-5 sm:h-5 text-gray-400 transition-transform duration-200 flex-shrink-0 ml-2 ${expandedSections[section.id] ? 'rotate-180' : ''
                          }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    {expandedSections[section.id] && section.items && (
                      <div className="px-4 sm:px-6 md:px-8 pb-4 sm:pb-6 bg-gray-50/50">
                        <div className="pl-4 sm:pl-6 md:pl-8">
                          {section.items.map((item) => (
                            <CheckboxItem
                              key={item.id}
                              item={item}
                              checked={checked}
                              onToggle={toggleCheck}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 order-1 lg:order-2">
            <div className="space-y-4 sm:space-y-6">
              {/* Info card */}
              <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 border border-gray-100">
                <h4 className="text-sm sm:text-base font-semibold text-gray-900 mb-3 sm:mb-4">About this demo</h4>
                <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                  This checklist was generated by analyzing policies from major payers. In production, Lamar Health does this automatically for any specialty medication.
                </p>
                <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-100">
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-2 sm:mb-3">Policy sources</p>
                  <div className="flex flex-wrap gap-2">
                    {['Aetna', 'UHC', 'BCBS MI', 'Amerigroup'].map((source) => (
                      <span key={source} className="px-2 sm:px-3 py-1 bg-gray-100 rounded-full text-xs text-gray-600">
                        {source}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Download card - Sticky so it follows scroll */}
              <div className="lg:sticky lg:top-6 lg:z-10">
                <div className="bg-gray-900 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 text-white">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/10 flex items-center justify-center mb-4 sm:mb-6">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h4 className="text-lg sm:text-xl font-semibold mb-2">Export Checklist</h4>
                  <p className="text-gray-400 text-xs sm:text-sm mb-4 sm:mb-6">Download a PDF version with all requirements.</p>
                  <Button variant="primary" onClick={handleDownloadPDF} className="w-full text-sm sm:text-base">
                    Download PDF
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
