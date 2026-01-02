const fs = require('fs');
const path = require('path');
const pdf = require('pdf-parse');
// In version 2.4.5, pdf-parse exports a PDFParse class
const PDFParse = pdf.PDFParse;

const Tesseract = require('tesseract.js');
let pdfImgConvert;
try {
    pdfImgConvert = require('pdf-img-convert');
} catch (e) {
    console.warn('NOTE: pdf-img-convert not found. This is optional and only required for OCR of scanned PDFs.');
    console.warn('Standard text-based PDF extraction will still work.');
}

/**
 * Clean and normalize extracted text
 * @param {string} text 
 * @returns {string}
 */
const cleanText = (text) => {
    if (!text) return '';

    return text
        .replace(/(\r\n|\n|\r)/gm, ' ') // Replace newlines with spaces
        .replace(/\s+/g, ' ')           // Replace multiple spaces with single space
        .replace(/[^\x20-\x7E]/g, '')   // Remove non-printable characters
        .trim();
};

/**
 * Detect if text is mostly empty or garbage (likely scanned)
 * @param {string} text 
 * @returns {boolean}
 */
const isLikelyScanned = (text) => {
    if (!text || text.length < 100) return true;

    // Check ratio of whitespace/symbols to characters?
    // For now, simple length check or common resume words check
    const commonWords = ['experience', 'education', 'skills', 'summary', 'projects'];
    const foundWords = commonWords.filter(word => text.toLowerCase().includes(word));

    return foundWords.length < 2;
};

/**
 * Extract text from a PDF file
 * @param {string} filePath 
 * @returns {Promise<{text: string, isScanned: boolean}>}
 */
const extractTextFromPDF = async (filePath) => {
    try {
        const dataBuffer = fs.readFileSync(filePath);

        // 1. Try text-based extraction using the PDFParse class (pdf-parse 2.4.5+)
        const parser = new PDFParse({ data: dataBuffer });
        const textResult = await parser.getText();
        let extractedText = textResult.text || '';
        let isScanned = false;

        // 2. Check if it's likely scanned
        if (isLikelyScanned(extractedText)) {
            console.log('Text-based extraction failed or yielded poor results. Attempting OCR...');
            isScanned = true;

            try {
                // Check if pdfImgConvert is actually functional before using it
                if (!pdfImgConvert || typeof pdfImgConvert.convert !== 'function') {
                    throw new Error('OCR image conversion dependency is not available');
                }

                const outputImages = await pdfImgConvert.convert(filePath);

                let ocrText = '';
                for (let i = 0; i < outputImages.length; i++) {
                    console.log(`Performing OCR on page ${i + 1}...`);
                    const { data: { text } } = await Tesseract.recognize(
                        outputImages[i],
                        'eng',
                        { logger: m => console.log(m.status + ': ' + Math.round(m.progress * 100) + '%') }
                    );
                    ocrText += text + ' ';
                }
                extractedText = ocrText;
            } catch (ocrError) {
                console.warn('OCR extraction failed or skipped:', ocrError.message);
                // If text-based extraction yielded SOME text (even if low confidence), we use it. 
                // However, if it's very short, we recommend a text-based PDF.
                if (!extractedText || extractedText.trim().length < 50) {
                    throw new Error('This PDF appears to be scanned or image-based. Please upload a text-based PDF for best results.');
                }
            }
        }

        const cleanedText = cleanText(extractedText);

        if (!cleanedText) {
            throw new Error('No text could be extracted from the resume');
        }

        return {
            text: cleanedText,
            isScanned
        };
    } catch (error) {
        console.error('Extraction Error:', error);
        throw error;
    }
};

module.exports = {
    extractTextFromPDF,
    cleanText
};
