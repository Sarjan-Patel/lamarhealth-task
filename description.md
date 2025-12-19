# AI Implementation Description

## How the AI Tool Was Used

The application leverages two AI-powered services to automate policy document analysis and checklist generation. The workflow begins with **OCR.space API** to extract text from uploaded PDF policy documents. This OCR service handles the conversion of PDF content (including scanned documents) into machine-readable text, which is essential for processing policy documents that may not have selectable text layers.

Once the text is extracted, the application uses **OpenAI's GPT-4o-mini model** to perform intelligent analysis of the policy document. The AI is tasked with three main functions: (1) analyzing the document to identify its type and key information (medication name, policy number, effective dates, etc.), (2) generating a structured checklist of all approval requirements for the medication, and (3) extracting additional custom information based on user prompts. The AI processes the extracted text through carefully crafted prompts that guide it to understand medical policy documents and extract relevant approval criteria in a structured format.

## Prompts Written

### 1. PDF Information Analysis Prompt

**System Prompt:**
```
You are a medical document analyst. Analyze the provided text and identify:
1. Document type (e.g., "Prior Authorization Policy", "Coverage Policy", "Medical Policy")
2. What information is present (e.g., medication name, policy number, effective dates, approval criteria, coverage details, etc.)
3. Medication name (if mentioned)
4. Policy number (if present)
5. Effective date (if present)
6. A brief summary of what the document contains

Respond in JSON format with this structure:
{
  "documentType": "type of document",
  "detectedInformation": ["list", "of", "information", "types", "found"],
  "medicationName": "name or null",
  "policyNumber": "number or null",
  "effectiveDate": "date or null",
  "summary": "brief summary of document content"
}
```

**User Prompt:**
```
Analyze this document text and provide the information in JSON format:

[Extracted PDF text]
```

### 2. Checklist Generation Prompt

**System Prompt:**
```
You are a medical policy analyst specializing in extracting approval requirements from payer policy documents. Your task is to read the policy PDF and extract EVERY condition that must be met for the medication to be approved, turning those conditions into a clear, scannable checklist.

Think of it like this: "If I were an insurance reviewer or a clinician, what boxes must be checked before this medication is approved?"

What counts as an "approval requirement":
- Who is eligible (age requirements, gender, patient population, demographic criteria)
- Diagnosis requirements (specific diagnoses, disease states, condition codes)
- Clinical criteria (lab values, test results, disease severity measures, risk scores, biomarkers)
- Prior authorization rules (documentation needed, previous medications tried, duration of prior treatments, step therapy requirements)
- Exclusions/restrictions (medical conditions, risk factors, contraindications, maximum duration of therapy, concurrent medication restrictions)
- Administrative requirements (prescriber specialty, facility requirements, reauthorization criteria, quantity limits)

Every "must," "requires," "only if," "not approved when," "excluded if," etc. in the policy becomes a checklist item.

The checklist should be simple and structured, not an essay. Format: one requirement per line, plain text only, no numbering or bullets. Each line should be a single, actionable requirement that can be checked off.
```

**User Prompt:**
```
Read the following policy PDF text and extract every condition that must be met for the medication to be approved. Turn those conditions into a clear, scannable checklist.

Look specifically for:
- Eligibility requirements (age, gender, diagnosis, patient population)
- Clinical criteria (lab values, test results, disease severity, risk scores)
- Prior therapy requirements (what medications must be tried first, failure/intolerance criteria, duration requirements)
- Exclusions and contraindications (medical conditions, risk factors, concurrent medications that are not allowed)
- Coverage limitations (maximum duration, dosing limits, reauthorization rules, lifetime limits)
- Documentation requirements (what must be submitted with the prior authorization request)
- Administrative requirements (prescriber specialty, facility requirements, etc.)

Policy text:
[Extracted PDF text]

Provide ONLY the checklist items, one per line, without any explanations, formatting, or metadata. Each line should be a single requirement in the format: "Patient is [requirement]" or "Patient has [requirement]" or "Patient does NOT have [exclusion]".
```

### 3. Additional Information Extraction Prompt

**System Prompt:**
```
You are a medical document analyst. Extract specific information from the provided document text based on the user's request. Provide a clear, structured response with the requested information.
```

**User Prompt:**
```
Document text:
[Extracted PDF text]

User request: [User's custom extraction request]

Please extract and provide the requested information:
```

## Challenges Encountered

One of the primary challenges was handling the **Base64 encoding of PDF files** for the OCR API. The OCR.space API requires PDFs to be sent with a specific data URI prefix (`data:application/pdf;base64,`), and ensuring the FileReader API correctly converted files to Base64 with this prefix required careful implementation. Additionally, the **free tier of OCR.space has limitations** (1MB file size, 3-page PDF limit, 500 requests per day), which needed to be communicated to users through appropriate error handling.

Another significant challenge was **parsing the AI responses** consistently. The checklist generation prompt needed to be carefully crafted to ensure the AI returned plain text items without numbering or bullets, which required post-processing to clean up any formatting that might slip through. The JSON response format for document analysis was more reliable, but still required robust error handling for malformed JSON responses.

**Environment variable configuration** presented a challenge as well, since Vite requires environment variables to be prefixed with `VITE_` to be accessible in the client-side code. This meant the API key needed to be exposed to the client, which is acceptable for development but required clear documentation about security considerations. Finally, **managing the multi-stage processing workflow** (OCR → Analysis → Checklist generation) required careful state management to provide users with clear feedback during each stage, especially since API calls can take several seconds to complete.

