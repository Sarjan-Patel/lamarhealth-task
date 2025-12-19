# feat: Lamar Health Landing Page with Evenity PA Checklist

## Overview

Create a modern, accessible landing page for **Lamar Health** - an AI-powered healthcare workflow automation company specializing in prior authorization for specialty medications. The page will showcase Lamar Health's services and include a functional demonstration of the interview task: an Evenity (romosozumab) prior authorization checklist.

**Design Reference:** The landing page should follow the modern healthcare design aesthetic from the provided reference image featuring:
- Soft gradient backgrounds with glassmorphism effects
- Split-screen hero section
- Image grid with overlapping elements
- Clean typography with accent colors (lime/yellow-green CTAs)
- Minimal, professional healthcare aesthetic

---

## Problem Statement

Lamar Health needs a landing page that:
1. Communicates their value proposition (AI-powered prior authorization automation)
2. Demonstrates their expertise in specialty medication workflows
3. Showcases a working example via the Evenity PA requirements checklist
4. Follows modern healthcare design best practices and WCAG 2.1 AA accessibility standards

---

## Technical Approach

### Technology Stack (Fresh Project)

Since this is an empty repository, we'll set up:

| Component | Choice | Rationale |
|-----------|--------|-----------|
| Framework | **Vite + React** | Fast development, excellent DX, modern bundling |
| Styling | **Tailwind CSS** | Utility-first, great for glassmorphism effects, responsive |
| Language | **TypeScript** | Type safety, better DX |
| Deployment | Static HTML/CSS (exportable) | Simple hosting requirements |

### Project Structure

```
lamarhealth-task/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   └── Footer.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── HowItWorks.tsx
│   │   │   ├── EvenityChecklist.tsx
│   │   │   └── Stats.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       └── GlassCard.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
│   └── images/
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## Design Specifications

### Color Palette (Healthcare Trust + Modern Tech)

```css
/* Primary - Trust Blue */
--primary-900: #003D5B;
--primary-700: #0066A1;
--primary-500: #0088CC;

/* Accent - Action/CTA (Lime/Yellow-Green from reference) */
--accent-500: #C4D82E;
--accent-600: #B5C928;

/* Neutral */
--gray-50: #F8FAFC;
--gray-100: #F1F5F9;
--gray-900: #0F172A;

/* Gradients */
--gradient-hero: linear-gradient(135deg, #E8F4F8 0%, #F0F7FA 50%, #E5F0E8 100%);
```

### Typography

- **Headlines:** Inter or system-ui, 600-700 weight
- **Body:** Inter or system-ui, 400-500 weight
- **Sizes:** Following Tailwind's default scale

### Glassmorphism Effect

```css
.glass-card {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
}
```

---

## Page Sections

### 1. Header/Navigation

```
┌─────────────────────────────────────────────────────────────┐
│  [Lamar Health Logo]     Services  About  How It Works   ☰  │
└─────────────────────────────────────────────────────────────┘
```

**Components:**
- Logo (text-based initially)
- Navigation links (anchor links to page sections)
- Mobile hamburger menu

### 2. Hero Section (Split-Screen Layout)

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  • AI-Powered                                               │
│                                                             │
│  Automating Prior                    ┌─────────────────┐   │
│  Authorization for                   │                 │   │
│  Specialty Medications               │  [Dashboard     │   │
│                                      │   Preview]      │   │
│  Reduce administrative burden and    │                 │   │
│  accelerate patient access with      └─────────────────┘   │
│  intelligent workflow automation.                          │
│                                                             │
│  [View Evenity Checklist]  [Learn More]     ↓    ↑        │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Key Elements:**
- Tag: "AI-Powered"
- Headline: "Automating Prior Authorization for Specialty Medications"
- Subheadline: Value proposition text
- Primary CTA: "View Evenity Checklist" (scrolls to checklist section)
- Secondary CTA: "Learn More" (scrolls to services)
- Scroll indicators

### 3. Image Grid (Below Hero)

```
┌────────┬────────┬────────┬────────┐
│        │        │        │        │
│ [Img1] │ [Img2] │ [Img3] │ [Img4] │
│        │        │        │        │
└────────┴────────┴────────┴────────┘
```

**Images to use (placeholder/stock):**
- Healthcare professional working
- Digital interface/dashboard
- Medical technology
- Patient care

### 4. Services Section

```
┌─────────────────────────────────────────────────────────────┐
│                    What We Automate                         │
│                                                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │ 📋         │  │ 🔍         │  │ ✅         │          │
│  │ Intake     │  │ Policy     │  │ Prior Auth │          │
│  │ Automation │  │ Analysis   │  │ Submission │          │
│  │            │  │            │  │            │          │
│  │ Extract    │  │ AI-powered │  │ Auto-fill  │          │
│  │ data from  │  │ payer rule │  │ and submit │          │
│  │ faxes...   │  │ analysis   │  │ PA forms   │          │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Cards:**
1. **Intake Automation** - Extract data from faxes/emails into EHR
2. **Policy Interpretation** - AI analyzes payer rules and requirements
3. **PA Form Auto-Population** - Automatically fill prior auth forms
4. **Eligibility Verification** - Check patient eligibility in real-time
5. **Dashboard & Tracking** - Unified view of all submissions

### 5. Stats Section

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│    97%              95%              50%                    │
│  Reduction       Reduction       Faster Time               │
│  in Staff Time   in Errors       to Fill Rx                │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 6. Evenity Checklist Section (FUNCTIONAL - Interview Task)

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│           Evenity® (Romosozumab) PA Requirements            │
│                                                             │
│  This checklist demonstrates how Lamar Health extracts      │
│  and organizes approval criteria from payer policies.       │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ ☐ Patient Eligibility                               │   │
│  │   ☐ Patient is ≥18 years of age                     │   │
│  │   ☐ Receiving calcium & Vitamin D supplementation   │   │
│  │   ☐ No hypocalcemia                                 │   │
│  │   ☐ No MI or stroke within preceding year           │   │
│  │                                                     │   │
│  │ ☐ Diagnosis Requirements                            │   │
│  │   ☐ Postmenopausal osteoporosis diagnosis          │   │
│  │   ☐ High risk for fracture (one of:)               │   │
│  │     ☐ T-score ≤ -2.5                               │   │
│  │     ☐ History of fragility fracture                │   │
│  │     ☐ FRAX ≥20% major osteoporotic or ≥3% hip      │   │
│  │                                                     │   │
│  │ ☐ Prior Therapy Requirements                        │   │
│  │   ☐ Trial and failure of oral bisphosphonate       │   │
│  │   ☐ OR if very high risk: trial of zoledronate     │   │
│  │                                                     │   │
│  │ ☐ Exclusions (must NOT have)                        │   │
│  │   ☐ Concurrent use of: Prolia, bisphosphonates,    │   │
│  │     Forteo, Tymlos, Evista, Miacalcin, Reclast     │   │
│  │   ☐ Previous lifetime use of Evenity ≥12 months    │   │
│  │                                                     │   │
│  │ ☐ Coverage Limits                                   │   │
│  │   ☐ Max 210 units/month for 12 doses               │   │
│  │   ☐ Authorization valid for 12 months              │   │
│  │   ☐ No renewal (lifetime limit)                    │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  [Download Checklist PDF]                                   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Features:**
- Interactive checkboxes (purely visual feedback, no persistence needed)
- Collapsible sections
- Single functional button: "Download Checklist PDF" (generates/downloads checklist)
- Source attribution with links

### 7. How It Works Section

```
┌─────────────────────────────────────────────────────────────┐
│                    How Lamar Health Works                   │
│                                                             │
│     1              2              3              4          │
│    ───            ───            ───            ───         │
│  Upload        AI Analyzes    Auto-Fill      Track &       │
│  Documents     Policy         PA Forms       Monitor       │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 8. Footer

```
┌─────────────────────────────────────────────────────────────┐
│  Lamar Health                                               │
│  AI-Powered Prior Authorization                             │
│                                                             │
│  © 2025 Lamar Health. Backed by Y Combinator.              │
└─────────────────────────────────────────────────────────────┘
```

---

## Evenity Approval Requirements Checklist (Complete)

Based on research from multiple payer policies ([UHC](https://www.uhcprovider.com/), [Aetna](https://www.aetna.com/cpb/medical/data/900_999/0954.html), [BCBS Michigan](https://www.bcbsm.com/), [Amerigroup](https://provider.amerigroup.com/)):

### Patient Eligibility
- [ ] Patient is at least 18 years of age
- [ ] Patient is receiving calcium and Vitamin D supplementation (if dietary intake inadequate)
- [ ] Patient does NOT have hypocalcemia
- [ ] Patient has NOT had a myocardial infarction (MI) within the preceding year
- [ ] Patient has NOT had a stroke within the preceding year

### Diagnosis Requirements
- [ ] Diagnosis of postmenopausal osteoporosis
- [ ] Patient is at HIGH RISK for fracture, defined as one or more of:
  - [ ] T-score ≤ -2.5 (spine, femoral neck, total hip, or distal 1/3 radius)
  - [ ] History of fragility/low-trauma fracture
  - [ ] History of osteoporotic fracture as adult
  - [ ] FRAX score: ≥20% 10-year major osteoporotic fracture risk OR ≥3% hip fracture risk
  - [ ] Parental history of hip fracture
  - [ ] Low BMI
  - [ ] Rheumatoid arthritis
  - [ ] Current smoking
  - [ ] Alcohol intake ≥3 drinks/day
  - [ ] History of oral glucocorticoids >5mg/day prednisone

### Prior Therapy Requirements
- [ ] Trial and failure of oral bisphosphonate therapy
- [ ] **For very high risk patients:** Trial and failure of zoledronate (Reclast), OR
- [ ] Zoledronate is contraindicated → trial of preferred denosumab product
- [ ] Very high risk defined as: recent fracture (within 12 months) OR fractures while on approved osteoporosis therapy

### Contraindicated Concurrent Medications (Must NOT be using)
- [ ] NOT using Prolia (denosumab)
- [ ] NOT using bisphosphonates
- [ ] NOT using Evista (raloxifene)
- [ ] NOT using Miacalcin/Fortical (calcitonin nasal spray)
- [ ] NOT using Reclast (zoledronic acid)
- [ ] NOT using Forteo (teriparatide)
- [ ] NOT using Tymlos (abaloparatide)

### Coverage Limitations
- [ ] Total lifetime Evenity use: less than 12 months
- [ ] Dosing: Maximum 210 billable units per month
- [ ] Duration: 12 monthly doses maximum (anabolic effect wanes after 12 doses)
- [ ] Initial authorization: 12 months
- [ ] Renewal: NOT available (one-time lifetime course)

### Documentation Required for PA Submission
- [ ] Patient demographics
- [ ] Diagnosis codes (ICD-10)
- [ ] DEXA scan results with T-scores
- [ ] FRAX calculator results (if applicable)
- [ ] List of previous osteoporosis treatments tried
- [ ] Documentation of bisphosphonate failure/intolerance
- [ ] Cardiovascular history (MI, stroke within 1 year)
- [ ] Calcium/Vitamin D supplementation status

---

## Acceptance Criteria

### Functional Requirements
- [ ] Landing page loads and displays all sections correctly
- [ ] Navigation links scroll to appropriate sections smoothly
- [ ] "View Evenity Checklist" button scrolls to checklist section
- [ ] Checklist checkboxes are interactive (toggle on click)
- [ ] "Download Checklist PDF" button generates and downloads a PDF of the checklist
- [ ] Page is fully responsive (mobile, tablet, desktop)

### Non-Functional Requirements
- [ ] WCAG 2.1 AA accessibility compliance
  - [ ] Color contrast ≥4.5:1 for text
  - [ ] All images have alt text
  - [ ] Keyboard navigation works for all interactive elements
  - [ ] Focus indicators visible
- [ ] Performance: LCP < 2.5 seconds
- [ ] Works in modern browsers (Chrome, Firefox, Safari, Edge)

### Design Requirements
- [ ] Matches reference image aesthetic (glassmorphism, soft gradients)
- [ ] Consistent typography hierarchy
- [ ] Lime/yellow-green accent color for primary CTAs
- [ ] Professional healthcare look and feel

---

## Implementation Steps

### Phase 1: Project Setup
1. Initialize Vite + React + TypeScript project
2. Install and configure Tailwind CSS
3. Set up project structure (folders, base files)
4. Configure custom color palette in tailwind.config.js

### Phase 2: Core Components
1. Create UI components (Button, Card, GlassCard)
2. Build Header with navigation
3. Build Footer

### Phase 3: Page Sections
1. Implement Hero section with split-screen layout
2. Create image grid section
3. Build Services section with feature cards
4. Implement Stats section
5. Build How It Works section

### Phase 4: Evenity Checklist (Core Feature)
1. Create EvenityChecklist component with all requirements
2. Implement interactive checkboxes
3. Add PDF generation functionality (using html2pdf or similar)
4. Style to match design system

### Phase 5: Polish & Accessibility
1. Add smooth scroll behavior
2. Implement responsive design breakpoints
3. Add accessibility attributes (aria-labels, roles)
4. Test keyboard navigation
5. Validate color contrast

### Phase 6: Final Testing
1. Cross-browser testing
2. Mobile responsiveness testing
3. Performance audit (Lighthouse)
4. Accessibility audit

---

## Files to Create

| File | Purpose |
|------|---------|
| `package.json` | Dependencies and scripts |
| `vite.config.ts` | Vite configuration |
| `tailwind.config.js` | Tailwind customization |
| `tsconfig.json` | TypeScript configuration |
| `index.html` | Entry HTML |
| `src/main.tsx` | React entry point |
| `src/App.tsx` | Main App component |
| `src/index.css` | Global styles + Tailwind |
| `src/components/layout/Header.tsx` | Navigation header |
| `src/components/layout/Footer.tsx` | Page footer |
| `src/components/sections/Hero.tsx` | Hero section |
| `src/components/sections/ImageGrid.tsx` | Image grid below hero |
| `src/components/sections/Services.tsx` | Services/features |
| `src/components/sections/Stats.tsx` | Statistics |
| `src/components/sections/HowItWorks.tsx` | Process steps |
| `src/components/sections/EvenityChecklist.tsx` | Interactive checklist |
| `src/components/ui/Button.tsx` | Button component |
| `src/components/ui/GlassCard.tsx` | Glassmorphism card |

---

## References

### Research Sources
- [Evenity PA Requirements - UHC](https://www.uhcprovider.com/content/dam/provider/docs/public/policies/comm-medical-drug/evenity-romosozumab-aqqg.pdf)
- [Evenity Clinical Policy - Aetna](https://www.aetna.com/cpb/medical/data/900_999/0954.html)
- [Evenity Policy - BCBS Michigan](https://www.bcbsm.com/amslibs/content/dam/public/providers/documents/evenity-romosozumab-policy.pdf)
- [Evenity PA Tip Sheet - Amgen](https://www.evenityhcp.com/-/media/Themes/Amgen/EvenityHCP-com/EvenityHCP-com/pdfs/EVENITY_USA-785-82613_ASC-40855_Tip_sheet_Digital.pdf)

### Design Best Practices
- [Healthcare Landing Page Best Practices - Landingi](https://landingi.com/blog/how-to-create-the-best-healthcare-landing-page/)
- [Healthcare UX Design Trends 2025 - Webstacks](https://www.webstacks.com/blog/healthcare-ux-design)
- [WCAG 2.1 AA for Healthcare - Stamats](https://www.stamats.com/insights/what-new-hhs-rule-means-healthcare-websites/)
- [Glassmorphism CSS Guide - Interaction Design Foundation](https://www.interaction-design.org/literature/topics/glassmorphism)
- [CTA Design Best Practices - Unbounce](https://unbounce.com/conversion-rate-optimization/call-to-action-examples/)

---

## Notes on Buttons

Per requirements, **only functional buttons** are included:

| Button | Function | Location |
|--------|----------|----------|
| "View Evenity Checklist" | Scrolls to checklist section | Hero |
| "Learn More" | Scrolls to services section | Hero |
| "Download Checklist PDF" | Downloads PDF of checklist | Checklist section |
| Navigation links | Anchor scroll to sections | Header |

**Excluded:** Contact forms, sign-up buttons, demo request buttons (not functional for this task).
