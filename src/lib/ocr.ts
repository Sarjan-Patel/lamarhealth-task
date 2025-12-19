const OCR_API_KEY = 'K86612638788957';
const OCR_API_URL = 'https://api.ocr.space/parse/image';

export interface OCRResponse {
  ParsedResults: Array<{
    FileParseExitCode: number;
    ParsedText: string;
    ErrorMessage?: string;
    ErrorDetails?: string;
  }>;
  OCRExitCode: number;
  IsErroredOnProcessing: boolean;
  ErrorMessage?: string;
  ErrorDetails?: string;
  ProcessingTimeInMilliseconds: string;
}

export interface OCRResult {
  text: string;
  success: boolean;
  error?: string;
}

/**
 * Converts a File to Base64 string with proper data URI prefix
 */
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      // Remove data URL prefix if present, we'll add our own
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve(`data:application/pdf;base64,${base64}`);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Extracts text from a PDF file using OCR.space API.
 * Works with any PDF document regardless of content type or medication.
 */
export async function extractTextFromPDF(file: File): Promise<OCRResult> {
  try {
    // Convert file to Base64
    const base64Image = await fileToBase64(file);

    // Create FormData
    const formData = new FormData();
    formData.append('base64Image', base64Image);
    formData.append('language', 'eng');
    formData.append('isOverlayRequired', 'false');
    formData.append('filetype', 'PDF');

    // Call OCR API
    const response = await fetch(OCR_API_URL, {
      method: 'POST',
      headers: {
        apikey: OCR_API_KEY,
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`OCR API request failed: ${response.status} ${response.statusText}`);
    }

    const data: OCRResponse = await response.json();

    // Check for errors
    if (data.IsErroredOnProcessing) {
      return {
        text: '',
        success: false,
        error: data.ErrorMessage || 'Unknown error occurred during OCR processing',
      };
    }

    // Extract text from parsed results
    if (data.ParsedResults && data.ParsedResults.length > 0) {
      const firstResult = data.ParsedResults[0];
      
      if (firstResult.FileParseExitCode === 1) {
        // Success
        return {
          text: firstResult.ParsedText || '',
          success: true,
        };
      } else {
        // Parse error
        return {
          text: '',
          success: false,
          error: firstResult.ErrorMessage || `Parse error: ${firstResult.FileParseExitCode}`,
        };
      }
    }

    return {
      text: '',
      success: false,
      error: 'No parsed results returned from OCR API',
    };
  } catch (error) {
    return {
      text: '',
      success: false,
      error: error instanceof Error ? error.message : 'Failed to extract text from PDF',
    };
  }
}

