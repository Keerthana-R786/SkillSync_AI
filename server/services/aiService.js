const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Parses and cleans the AI response to extract JSON
 * @param {string} response - Raw response text from AI
 * @returns {Object} - Parsed JSON object
 */
const parseAIResponse = (response) => {
    try {
        // Try to find JSON block in markdown
        const jsonMatch = response.match(/```json\n([\s\S]*?)\n```/) ||
            response.match(/{[\s\S]*}/);

        const jsonStr = jsonMatch ? jsonMatch[1] || jsonMatch[0] : response;
        return JSON.parse(jsonStr);
    } catch (error) {
        console.error('Failed to parse AI response:', error);
        console.log('Raw response that failed to parse:', response);
        return null;
    }
};

/**
 * Validates and normalizes the AI analysis data
 * @param {Object} data - Parsed AI data
 * @returns {Object} - Normalized analysis object with fallbacks
 */
const normalizeAnalysis = (data) => {
    const fallback = {
        skills: [],
        experience: 'Not specified',
        education: [],
        jobRoles: [],
        summary: ''
    };

    if (!data) return fallback;

    return {
        skills: Array.isArray(data.skills) ? data.skills : fallback.skills,
        experience: data.experience || fallback.experience,
        education: Array.isArray(data.education) ? data.education.map(edu => ({
            degree: edu.degree || 'Unknown',
            specialization: edu.specialization || 'General',
            institution: edu.institution || 'Unknown',
            year: edu.year || 'N/A'
        })) : fallback.education,
        jobRoles: Array.isArray(data.jobRoles) ? data.jobRoles : fallback.jobRoles,
        summary: data.summary || fallback.summary
    };
};

/**
 * Analyzes resume text using Gemini AI
 * @param {string} text - Cleaned resume text
 * @returns {Promise<Object>} - Structured analysis data
 */
const analyzeResume = async (text) => {
    try {
        if (!process.env.GEMINI_API_KEY) {
            throw new Error('GEMINI_API_KEY is not configured');
        }

        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

        const prompt = `
            Analyze the following resume text and extract key information into a structured JSON format.
            Identify technical skills, tools, soft skills, total years of experience, job roles held, and education details.

            Input Resume Text:
            """
            ${text}
            """

            Required JSON format (return ONLY this JSON):
            {
                "skills": ["List of technical, tool-based, and soft skills"],
                "experience": "Brief summary of total experience or years",
                "education": [
                    {
                        "degree": "Degree name",
                        "specialization": "Major or field of study",
                        "institution": "University or college name",
                        "year": "Graduation year"
                    }
                ],
                "jobRoles": ["Significant titles or roles held"],
                "summary": "2-sentence professional summary"
            }
        `;

        const result = await model.generateContent(prompt);
        const responseText = result.response.text();

        const parsedData = parseAIResponse(responseText);
        const normalizedData = normalizeAnalysis(parsedData);

        console.log('Normalized AI Analysis:', JSON.stringify(normalizedData, null, 2));
        return normalizedData;
    } catch (error) {
        console.error('AI Analysis Error:', error);
        return normalizeAnalysis(null);
    }
};

module.exports = {
    analyzeResume
};
