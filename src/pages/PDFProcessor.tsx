import { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Button } from '../components/ui/Button';
import { GlassCard } from '../components/ui/GlassCard';
import { extractTextFromPDF } from '../lib/ocr';
import { 
  generateChecklist, 
  analyzePDFInfo, 
  extractAdditionalInfo,
  type ChecklistItem,
  type PDFInfoAnalysis 
} from '../lib/openai';

type ProcessingStage = 'idle' | 'ocr' | 'analyzing' | 'ai' | 'complete' | 'error';

/**
 * Formats extracted OCR text to be more readable by:
 * - Normalizing whitespace (multiple spaces/tabs to single space)
 * - Fixing line breaks (preserving paragraphs, removing mid-sentence breaks)
 * - Cleaning up spacing around punctuation
 * - Ensuring proper word spacing
 */
function formatExtractedText(text: string): string {
  if (!text) return '';
  
  let formatted = text;
  
  // Replace tabs with spaces
  formatted = formatted.replace(/\t/g, ' ');
  
  // Replace multiple spaces with single space
  formatted = formatted.replace(/[ ]{2,}/g, ' ');
  
  // Fix line breaks: remove single line breaks that are in the middle of sentences
  // Keep line breaks that are followed by capital letters (likely new sentences/paragraphs)
  // or preceded by punctuation (end of sentence)
  formatted = formatted.replace(/([a-z0-9,;:])\n([a-z])/g, '$1 $2');
  
  // Normalize multiple newlines to double newline (paragraph breaks)
  formatted = formatted.replace(/\n{3,}/g, '\n\n');
  
  // Fix spacing around punctuation (remove space before, ensure space after)
  formatted = formatted.replace(/\s+([.,;:!?])/g, '$1');
  formatted = formatted.replace(/([.,;:!?])([a-zA-Z0-9])/g, '$1 $2');
  
  // Fix spacing around parentheses and brackets
  formatted = formatted.replace(/\s*\(\s*/g, ' (');
  formatted = formatted.replace(/\s*\)\s*/g, ') ');
  formatted = formatted.replace(/\s*\[\s*/g, ' [');
  formatted = formatted.replace(/\s*\]\s*/g, '] ');
  
  // Fix spacing around dashes (em dashes and en dashes)
  formatted = formatted.replace(/\s*[—–]\s*/g, ' — ');
  
  // Ensure space after colons (but not in times like "12:30")
  formatted = formatted.replace(/:([a-zA-Z])/g, ': $1');
  
  // Remove spaces at the start of lines (except for intentional indentation)
  formatted = formatted.replace(/\n +/g, '\n');
  
  // Normalize paragraph breaks (ensure consistent double newlines)
  formatted = formatted.replace(/\n\n+/g, '\n\n');
  
  // Trim whitespace from start and end of each line
  formatted = formatted.split('\n').map(line => line.trim()).join('\n');
  
  // Final trim
  formatted = formatted.trim();
  
  return formatted;
}

export function PDFProcessor() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const checklistRef = useRef<HTMLDivElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [stage, setStage] = useState<ProcessingStage>('idle');
  const [extractedText, setExtractedText] = useState<string>('');
  const [pdfInfo, setPdfInfo] = useState<PDFInfoAnalysis | null>(null);
  const [checklist, setChecklist] = useState<ChecklistItem[]>([]);
  const [error, setError] = useState<string>('');
  const [showExtractedText, setShowExtractedText] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [additionalExtractionPrompt, setAdditionalExtractionPrompt] = useState('');
  const [additionalExtractionResult, setAdditionalExtractionResult] = useState<string>('');
  const [isExtractingAdditional, setIsExtractingAdditional] = useState(false);
  const [showAdditionalExtraction, setShowAdditionalExtraction] = useState(false);

  // Get API key from environment variable
  const openaiKey = import.meta.env.VITE_OPENAI_API_KEY || '';

  const handleFileSelect = useCallback((file: File) => {
    if (file.type !== 'application/pdf') {
      setError('Please upload a PDF file');
      return;
    }
    setSelectedFile(file);
    setError('');
    setStage('idle');
    setExtractedText('');
    setPdfInfo(null);
    setChecklist([]);
    setAdditionalExtractionResult('');
    setAdditionalExtractionPrompt('');
  }, []);

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const processPDF = async () => {
    if (!selectedFile) {
      setError('Please select a PDF file');
      return;
    }

    if (!openaiKey.trim()) {
      setError('OpenAI API key is not configured. Please add VITE_OPENAI_API_KEY to your .env file.');
      return;
    }

    setError('');
    setStage('ocr');

    try {
      // Step 1: Extract text using OCR
      const ocrResult = await extractTextFromPDF(selectedFile);

      if (!ocrResult.success) {
        setError(ocrResult.error || 'Failed to extract text from PDF');
        setStage('error');
        return;
      }

      if (!ocrResult.text || ocrResult.text.trim().length === 0) {
        setError('No text could be extracted from the PDF. The PDF might be empty or contain only images.');
        setStage('error');
        return;
      }

      setExtractedText(ocrResult.text);
      setStage('analyzing');

      // Step 2: Analyze PDF information
      const infoResult = await analyzePDFInfo(ocrResult.text, openaiKey);

      if (!infoResult.success) {
        setError(infoResult.error || 'Failed to analyze PDF information');
        setStage('error');
        return;
      }

      setPdfInfo(infoResult.analysis);
      setStage('ai');

      // Step 3: Generate checklist using OpenAI
      const checklistResult = await generateChecklist(ocrResult.text, openaiKey);

      if (!checklistResult.success) {
        setError(checklistResult.error || 'Failed to generate checklist');
        setStage('error');
        return;
      }

      setChecklist(checklistResult.items);
      setStage('complete');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      setStage('error');
    }
  };

  const handleExtractAdditional = async () => {
    if (!additionalExtractionPrompt.trim()) {
      setError('Please enter what information you want to extract');
      return;
    }

    if (!extractedText) {
      setError('No extracted text available');
      return;
    }

    setIsExtractingAdditional(true);
    setError('');

    try {
      const result = await extractAdditionalInfo(extractedText, additionalExtractionPrompt, openaiKey);

      if (!result.success) {
        setError(result.error || 'Failed to extract additional information');
        return;
      }

      setAdditionalExtractionResult(result.result);
      setShowAdditionalExtraction(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsExtractingAdditional(false);
    }
  };

  const handleChecklistItemToggle = (index: number) => {
    setChecklist(prev => prev.map((item, i) => 
      i === index ? { ...item, checked: !item.checked } : item
    ));
  };

  const copyChecklist = () => {
    const text = checklist.map(item => `${item.checked ? '✓' : '☐'} ${item.text}`).join('\n');
    navigator.clipboard.writeText(text);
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
      filename: 'approval-requirements-checklist.pdf',
      image: { type: 'jpeg' as const, quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' as const },
    };

    html2pdf().set(opt).from(clone).save();
  };

  const reset = () => {
    setSelectedFile(null);
    setStage('idle');
    setExtractedText('');
    setPdfInfo(null);
    setChecklist([]);
    setError('');
    setAdditionalExtractionResult('');
    setAdditionalExtractionPrompt('');
    setShowAdditionalExtraction(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="pt-20 sm:pt-24 pb-12 sm:pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20">
          {/* Page Header */}
          <div className="mb-6 sm:mb-8">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-4 sm:mb-6 transition-colors text-sm sm:text-base"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Home
            </button>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-light text-gray-900 mb-2 sm:mb-3">
              PDF Policy
            </h1>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">
              Analyzer
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-gray-500 max-w-2xl">
              Upload a policy PDF to extract text, analyze document information, and automatically generate a comprehensive checklist of all approval requirements using AI.
            </p>
          </div>

          {/* API Key Status */}
          {!openaiKey && (
            <GlassCard className="p-4 mb-6 border-2 border-yellow-200 bg-yellow-50">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-yellow-900 mb-1">OpenAI API Key Required</p>
                  <p className="text-xs text-yellow-700">
                    Please add your OpenAI API key to the .env file as VITE_OPENAI_API_KEY
                  </p>
                </div>
              </div>
            </GlassCard>
          )}

          {/* File Upload Section */}
          {stage === 'idle' || stage === 'error' ? (
            <GlassCard className="p-4 sm:p-6 md:p-8 mb-4 sm:mb-6">
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-12 text-center transition-all ${
                  isDragging
                    ? 'border-primary-500 bg-primary-50'
                    : selectedFile
                    ? 'border-gray-300 bg-gray-50'
                    : 'border-gray-200 bg-white hover:border-primary-300 hover:bg-primary-50/30'
                }`}
              >
                {selectedFile ? (
                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex items-center justify-center">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary-100 rounded-xl flex items-center justify-center">
                        <svg className="w-6 h-6 sm:w-8 sm:h-8 text-primary-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <p className="text-base sm:text-lg font-semibold text-gray-900 break-words">{selectedFile.name}</p>
                      <p className="text-xs sm:text-sm text-gray-500 mt-1">
                        {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 justify-center">
                      <Button onClick={processPDF} variant="primary" size="md" className="sm:!px-8 sm:!py-4 sm:!text-lg" disabled={!openaiKey}>
                        Process PDF
                      </Button>
                      <Button onClick={reset} variant="outline" size="md" className="sm:!px-8 sm:!py-4 sm:!text-lg">
                        Change File
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex items-center justify-center">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-100 rounded-xl flex items-center justify-center">
                        <svg className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <p className="text-base sm:text-lg font-semibold text-gray-900 mb-1">
                        Drop your PDF here or click to browse
                      </p>
                      <p className="text-xs sm:text-sm text-gray-500">
                        Supported format: PDF (max 5MB for free tier)
                      </p>
                    </div>
                    <Button
                      onClick={() => fileInputRef.current?.click()}
                      variant="primary"
                      size="md"
                      className="sm:!px-8 sm:!py-4 sm:!text-lg"
                    >
                      Select PDF File
                    </Button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf"
                      onChange={handleFileInputChange}
                      className="hidden"
                    />
                  </div>
                )}
              </div>
            </GlassCard>
          ) : null}

          {/* Processing Status */}
          {stage === 'ocr' || stage === 'analyzing' || stage === 'ai' ? (
            <GlassCard className="p-6 sm:p-8 mb-4 sm:mb-6">
              <div className="text-center space-y-3 sm:space-y-4">
                <div className="flex justify-center">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
                <div>
                  <p className="text-base sm:text-lg font-semibold text-gray-900">
                    {stage === 'ocr' && 'Extracting text from PDF...'}
                    {stage === 'analyzing' && 'Analyzing document information...'}
                    {stage === 'ai' && 'Generating checklist with AI...'}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1">
                    {stage === 'ocr' && 'This may take a few moments depending on the PDF size.'}
                    {stage === 'analyzing' && 'Identifying document type and key information...'}
                    {stage === 'ai' && 'Analyzing the document and creating your checklist.'}
                  </p>
                </div>
              </div>
            </GlassCard>
          ) : null}

          {/* Error Display */}
          {error && stage === 'error' ? (
            <GlassCard className="p-6 mb-6 border-2 border-red-200 bg-red-50">
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="flex-1">
                  <p className="font-semibold text-red-900 mb-1">Error</p>
                  <p className="text-sm text-red-700">{error}</p>
                </div>
                <Button onClick={reset} variant="outline" size="sm">
                  Try Again
                </Button>
              </div>
            </GlassCard>
          ) : null}

          {/* Results Section */}
          {stage === 'complete' && (pdfInfo || checklist.length > 0) ? (
            <div className="space-y-4 sm:space-y-6">
              {/* PDF Information Analysis */}
              {pdfInfo && (
                <GlassCard className="p-4 sm:p-6">
                  <div className="flex items-center gap-2 mb-3 sm:mb-4">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Document Information</h2>
                  </div>
                  
                  <div className="space-y-3 sm:space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <div className="p-3 sm:p-4 bg-primary-50 rounded-lg sm:rounded-xl border border-primary-100">
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Document Type</p>
                        <p className="text-sm sm:text-base font-semibold text-gray-900 break-words">{pdfInfo.documentType}</p>
                      </div>
                      {pdfInfo.medicationName && (
                        <div className="p-3 sm:p-4 bg-accent-50 rounded-lg sm:rounded-xl border border-accent-100">
                          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Medication</p>
                          <p className="text-sm sm:text-base font-semibold text-gray-900 break-words">{pdfInfo.medicationName}</p>
                        </div>
                      )}
                      {pdfInfo.policyNumber && (
                        <div className="p-3 sm:p-4 bg-gray-50 rounded-lg sm:rounded-xl border border-gray-200">
                          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Policy Number</p>
                          <p className="text-sm sm:text-base font-semibold text-gray-900 break-words">{pdfInfo.policyNumber}</p>
                        </div>
                      )}
                      {pdfInfo.effectiveDate && (
                        <div className="p-3 sm:p-4 bg-gray-50 rounded-lg sm:rounded-xl border border-gray-200">
                          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Effective Date</p>
                          <p className="text-sm sm:text-base font-semibold text-gray-900 break-words">{pdfInfo.effectiveDate}</p>
                        </div>
                      )}
                    </div>

                    {pdfInfo.detectedInformation.length > 0 && (
                      <div className="p-3 sm:p-4 bg-gray-50 rounded-lg sm:rounded-xl border border-gray-200">
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-2 sm:mb-3">Detected Information Types</p>
                        <div className="flex flex-wrap gap-2">
                          {pdfInfo.detectedInformation.map((info, index) => (
                            <span
                              key={index}
                              className="px-2 sm:px-3 py-1 sm:py-1.5 bg-white border border-gray-200 rounded-lg text-xs sm:text-sm text-gray-700 font-medium"
                            >
                              {info}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {pdfInfo.summary && (
                      <div className="p-3 sm:p-4 bg-gray-50 rounded-lg sm:rounded-xl border border-gray-200">
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Summary</p>
                        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{pdfInfo.summary}</p>
                      </div>
                    )}
                  </div>
                </GlassCard>
              )}

              {/* Extracted Text (Collapsible) */}
              {extractedText && (
                <GlassCard className="p-4 sm:p-6">
                  <button
                    onClick={() => setShowExtractedText(!showExtractedText)}
                    className="w-full flex items-center justify-between text-left"
                  >
                    <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Extracted Text</h2>
                    <svg
                      className={`w-4 h-4 sm:w-5 sm:h-5 text-gray-500 transition-transform flex-shrink-0 ml-2 ${showExtractedText ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {showExtractedText && (
                    <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-gray-50 rounded-lg sm:rounded-xl max-h-96 overflow-y-auto">
                      <div className="text-xs sm:text-sm text-gray-700 leading-relaxed font-sans whitespace-pre-wrap break-words">
                        {formatExtractedText(extractedText)}
                      </div>
                    </div>
                  )}
                </GlassCard>
              )}

              {/* Checklist */}
              {checklist.length > 0 && (
                <GlassCard className="p-4 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0 mb-4 sm:mb-6">
                    <div>
                      <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Approval Requirements Checklist</h2>
                      <p className="text-xs sm:text-sm text-gray-500 mt-1">
                        {checklist.filter(item => item.checked).length} of {checklist.length} completed
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
                      <Button onClick={copyChecklist} variant="outline" size="sm" className="w-full sm:w-auto">
                        Copy Checklist
                      </Button>
                      <Button onClick={handleDownloadPDF} variant="primary" size="sm" className="w-full sm:w-auto">
                        Download Checklist
                      </Button>
                    </div>
                  </div>
                  <div ref={checklistRef} className="space-y-2 sm:space-y-3">
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Approval Requirements Checklist</h3>
                    {checklist.map((item, index) => (
                      <label
                        key={index}
                        className="flex items-start gap-2 sm:gap-3 p-3 sm:p-4 rounded-lg sm:rounded-xl border border-gray-200 hover:border-primary-300 hover:bg-primary-50/30 transition-all cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          checked={item.checked}
                          onChange={() => handleChecklistItemToggle(index)}
                          className="mt-1 w-4 h-4 sm:w-5 sm:h-5 text-primary-500 border-gray-300 rounded focus:ring-primary-500 focus:ring-2 flex-shrink-0"
                        />
                        <span className={`flex-1 text-sm sm:text-base text-gray-700 ${item.checked ? 'line-through text-gray-400' : ''}`}>
                          {item.text}
                        </span>
                      </label>
                    ))}
                  </div>
                </GlassCard>
              )}

              {/* Additional Extraction Section */}
              <GlassCard className="p-4 sm:p-6">
                <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">Extract Additional Information</h2>
                <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4">
                  Need to extract specific information from the PDF? Enter your request below.
                </p>
                <div className="space-y-3 sm:space-y-4">
                  <textarea
                    value={additionalExtractionPrompt}
                    onChange={(e) => setAdditionalExtractionPrompt(e.target.value)}
                    placeholder="e.g., What are the coverage limitations? What are the step therapy requirements?"
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-200 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none text-sm sm:text-base"
                    rows={3}
                  />
                  <Button
                    onClick={handleExtractAdditional}
                    variant="primary"
                    size="md"
                    disabled={!additionalExtractionPrompt.trim() || isExtractingAdditional}
                    className="w-full sm:w-auto"
                  >
                    {isExtractingAdditional ? 'Extracting...' : 'Extract Information'}
                  </Button>
                  
                  {showAdditionalExtraction && additionalExtractionResult && (
                    <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-primary-50 rounded-lg sm:rounded-xl border border-primary-100">
                      <p className="text-xs sm:text-sm font-semibold text-gray-900 mb-2">Extracted Information:</p>
                      <div className="text-xs sm:text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
                        {additionalExtractionResult}
                      </div>
                    </div>
                  )}
                </div>
              </GlassCard>

              {/* Process Another PDF */}
              <div className="flex justify-center">
                <Button onClick={reset} variant="primary" size="lg">
                  Process Another PDF
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      </main>
      <Footer />
    </div>
  );
}
