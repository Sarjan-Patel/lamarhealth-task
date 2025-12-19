const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

export interface ChecklistItem {
  text: string;
  checked: boolean;
}

export interface ChecklistResult {
  items: ChecklistItem[];
  success: boolean;
  error?: string;
}

export interface PDFInfoAnalysis {
  documentType: string;
  detectedInformation: string[];
  medicationName?: string;
  policyNumber?: string;
  effectiveDate?: string;
  summary: string;
}

export interface PDFInfoResult {
  analysis: PDFInfoAnalysis;
  success: boolean;
  error?: string;
}

/**
 * Generates a checklist of approval requirements from extracted PDF text using OpenAI.
 * Works with any medication policy document - extracts all approval requirements generically.
 */
export async function generateChecklist(extractedText: string, apiKey: string): Promise<ChecklistResult> {
  try {
    if (!apiKey || apiKey.trim() === '') {
      return {
        items: [],
        success: false,
        error: 'OpenAI API key is required. Please provide your API key in the environment variables.',
      };
    }

    const systemPrompt = `You are a medical policy analyst specializing in extracting approval requirements from payer policy documents. Your task is to read the policy PDF and extract EVERY condition that must be met for the medication to be approved, turning those conditions into a clear, scannable checklist.

Think of it like this: "If I were an insurance reviewer or a clinician, what boxes must be checked before this medication is approved?"

What counts as an "approval requirement":
- Who is eligible (age requirements, gender, patient population, demographic criteria)
- Diagnosis requirements (specific diagnoses, disease states, condition codes)
- Clinical criteria (lab values, test results, disease severity measures, risk scores, biomarkers)
- Prior authorization rules (documentation needed, previous medications tried, duration of prior treatments, step therapy requirements)
- Exclusions/restrictions (medical conditions, risk factors, contraindications, maximum duration of therapy, concurrent medication restrictions)
- Administrative requirements (prescriber specialty, facility requirements, reauthorization criteria, quantity limits)

Every "must," "requires," "only if," "not approved when," "excluded if," etc. in the policy becomes a checklist item.

The checklist should be simple and structured, not an essay. Format: one requirement per line, plain text only, no numbering or bullets. Each line should be a single, actionable requirement that can be checked off.`;

    const userPrompt = `Read the following policy PDF text and extract every condition that must be met for the medication to be approved. Turn those conditions into a clear, scannable checklist.

Look specifically for:
- Eligibility requirements (age, gender, diagnosis, patient population)
- Clinical criteria (lab values, test results, disease severity, risk scores)
- Prior therapy requirements (what medications must be tried first, failure/intolerance criteria, duration requirements)
- Exclusions and contraindications (medical conditions, risk factors, concurrent medications that are not allowed)
- Coverage limitations (maximum duration, dosing limits, reauthorization rules, lifetime limits)
- Documentation requirements (what must be submitted with the prior authorization request)
- Administrative requirements (prescriber specialty, facility requirements, etc.)

Policy text:
${extractedText}

Provide ONLY the checklist items, one per line, without any explanations, formatting, or metadata. Each line should be a single requirement in the format: "Patient is [requirement]" or "Patient has [requirement]" or "Patient does NOT have [exclusion]".`;

    const response = await fetch(OPENAI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.2,
        max_tokens: 3000,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMessage = errorData.error?.message || `OpenAI API request failed: ${response.status} ${response.statusText}`;
      throw new Error(errorMessage);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return {
        items: [],
        success: false,
        error: 'No content returned from OpenAI API',
      };
    }

    // Parse the checklist items from the response
    // Split by newlines and filter out empty lines
    const lines = content
      .split('\n')
      .map((line: string) => line.trim())
      .filter((line: string) => line.length > 0 && !line.match(/^(checklist|requirements?|items?):?$/i));

    // Convert to checklist items
    const items: ChecklistItem[] = lines.map((text: string) => ({
      text: text.replace(/^[-*•]\s*/, '').replace(/^\d+[.)]\s*/, ''), // Remove bullets and numbering
      checked: false,
    }));

    if (items.length === 0) {
      return {
        items: [],
        success: false,
        error: 'No checklist items could be extracted from the AI response',
      };
    }

    return {
      items,
      success: true,
    };
  } catch (error) {
    return {
      items: [],
      success: false,
      error: error instanceof Error ? error.message : 'Failed to generate checklist',
    };
  }
}

/**
 * Analyzes the PDF content to detect what kind of information is present
 */
export async function analyzePDFInfo(extractedText: string, apiKey: string): Promise<PDFInfoResult> {
  try {
    if (!apiKey || apiKey.trim() === '') {
      return {
        analysis: {
          documentType: 'Unknown',
          detectedInformation: [],
          summary: 'API key required',
        },
        success: false,
        error: 'OpenAI API key is required.',
      };
    }

    const systemPrompt = `You are a medical document analyst. Analyze the provided text and identify:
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
}`;

    const userPrompt = `Analyze this document text and provide the information in JSON format:

${extractedText.substring(0, 8000)}`;

    const response = await fetch(OPENAI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.2,
        max_tokens: 1000,
        response_format: { type: 'json_object' },
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMessage = errorData.error?.message || `OpenAI API request failed: ${response.status} ${response.statusText}`;
      throw new Error(errorMessage);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return {
        analysis: {
          documentType: 'Unknown',
          detectedInformation: [],
          summary: 'No analysis returned',
        },
        success: false,
        error: 'No content returned from OpenAI API',
      };
    }

    try {
      const analysis = JSON.parse(content) as PDFInfoAnalysis;
      return {
        analysis,
        success: true,
      };
    } catch (parseError) {
      return {
        analysis: {
          documentType: 'Unknown',
          detectedInformation: [],
          summary: 'Failed to parse analysis',
        },
        success: false,
        error: 'Failed to parse AI response',
      };
    }
  } catch (error) {
    return {
      analysis: {
        documentType: 'Unknown',
        detectedInformation: [],
        summary: 'Analysis failed',
      },
      success: false,
      error: error instanceof Error ? error.message : 'Failed to analyze PDF information',
    };
  }
}

/**
 * Extracts additional information based on user prompt
 */
export async function extractAdditionalInfo(
  extractedText: string,
  userPrompt: string,
  apiKey: string
): Promise<{ result: string; success: boolean; error?: string }> {
  try {
    if (!apiKey || apiKey.trim() === '') {
      return {
        result: '',
        success: false,
        error: 'OpenAI API key is required.',
      };
    }

    const systemPrompt = `You are a medical document analyst. Extract specific information from the provided document text based on the user's request. Provide a clear, structured response with the requested information.`;

    const userMessage = `Document text:
${extractedText.substring(0, 8000)}

User request: ${userPrompt}

Please extract and provide the requested information:`;

    const response = await fetch(OPENAI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userMessage },
        ],
        temperature: 0.3,
        max_tokens: 1500,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMessage = errorData.error?.message || `OpenAI API request failed: ${response.status} ${response.statusText}`;
      throw new Error(errorMessage);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return {
        result: '',
        success: false,
        error: 'No content returned from OpenAI API',
      };
    }

    return {
      result: content,
      success: true,
    };
  } catch (error) {
    return {
      result: '',
      success: false,
      error: error instanceof Error ? error.message : 'Failed to extract additional information',
    };
  }
}

