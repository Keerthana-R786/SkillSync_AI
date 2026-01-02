import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  FileText,
  Award,
  Briefcase,
  GraduationCap,
  TrendingUp,
  Lightbulb,
  Target,
  ArrowRight,
  Loader2
} from 'lucide-react';

// import { mockResumeAnalysis, mockAISuggestions } from '../utils/mockData'; // Removed
import { ResumeAnalysis as ResumeAnalysisType, AIsuggestion } from '../types';

export default function ResumeAnalysis() {
  const navigate = useNavigate();
  const location = useLocation();
  const [analysis, setAnalysis] = useState<ResumeAnalysisType | null>(null);
  const [suggestions, setSuggestions] = useState<AIsuggestion[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAnalysis = async () => {
      // For now, we assume the resume ID might be passed in state or we fetch the latest
      // For this demo, we'll try to find a stored resume ID or handle the redirection flow
      const resumeId = location.state?.resumeId;

      if (!resumeId) {
        setIsLoading(false);
        return;
      }

      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`http://localhost:5000/api/resumes/${resumeId}/extract`, {
          headers: {
            'x-auth-token': token || '',
          },
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || 'Extraction failed');
        }

        console.log('Resume ID:', resumeId);
        console.log('Full API Response:', data);

        const analysisData = data.analysis || {};

        setAnalysis({
          id: resumeId,
          fileName: 'Resume.pdf',
          uploadDate: new Date().toISOString(),
          score: 85, // Placeholder for now
          skills: analysisData.skills || [],
          experience: analysisData.experience || 'Not specified',
          education: analysisData.education || [],
          summary: analysisData.summary || '',
          jobRoles: analysisData.jobRoles || []
        });

        // Set generic suggestions if none provided by AI yet
        setSuggestions([
          {
            category: 'Content',
            title: 'Add more quantifiable achievements',
            description: 'Your experience section could benefit from more specific metrics and results.',
            priority: 'high'
          },
          {
            category: 'Structure',
            title: 'Summarize your skills better',
            description: 'Consider grouping your technical skills into categories for better readability.',
            priority: 'medium'
          }
        ]);
      } catch (err: any) {
        setError(err.message || 'Failed to analyze resume');
      } finally {
        setIsLoading(false);
      }
    };

    fetchAnalysis();
  }, [location.state]);

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-100';
    if (score >= 60) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  const getPriorityColor = (priority: string) => {
    if (priority === 'high') return 'bg-red-100 text-red-700';
    if (priority === 'medium') return 'bg-yellow-100 text-yellow-700';
    return 'bg-blue-100 text-blue-700';
  };

  if (isLoading) {
    return (
      <div className="min-h-[400px] flex flex-col items-center justify-center space-y-4">
        <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
        <p className="text-gray-600 font-medium">Analyzing your resume... This may take a moment.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 flex items-start gap-4">
          <div className="p-2 bg-red-100 rounded-lg">
            <TrendingUp className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <h3 className="font-bold text-red-900 mb-1">Analysis Failed</h3>
            <p className="text-red-700">{error}</p>
            <button
              onClick={() => navigate('/upload')}
              className="mt-4 bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Resume Analysis</h1>
            <p className="text-gray-600">
              No resume analysis found.
            </p>
          </div>
          <button
            onClick={() => navigate('/upload')} // Assuming /upload exists or similar
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors flex items-center gap-2"
          >
            Upload Resume
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
          <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Analysis Available</h3>
          <p className="text-gray-600 mb-6">Upload a resume to get detailed insights and AI suggestions.</p>
          <button
            onClick={() => navigate('/upload')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors inline-flex items-center gap-2"
          >
            Upload New Resume
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Resume Analysis</h1>
          <p className="text-gray-600">
            Detailed analysis and insights for {analysis.fileName}
          </p>
        </div>
        <button
          onClick={() => navigate('/job-matching')}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors flex items-center gap-2"
        >
          Match with Jobs
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className={`rounded-xl border border-gray-200 p-6 ${getScoreBgColor(analysis.score)}`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Overall Score</h3>
            <FileText className="w-5 h-5 text-gray-400" />
          </div>
          <div className="flex items-end gap-2 mb-2">
            <div className={`text-5xl font-bold ${getScoreColor(analysis.score)}`}>
              {analysis.score}
            </div>
            <div className="text-2xl text-gray-400 mb-2">/100</div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
            <div
              className={`h-3 rounded-full ${analysis.score >= 80 ? 'bg-green-500' : analysis.score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
              style={{ width: `${analysis.score}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-600">
            Your resume is performing {analysis.score >= 80 ? 'excellent' : analysis.score >= 60 ? 'good' : 'needs improvement'}
          </p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Skills Detected</h3>
            <Award className="w-5 h-5 text-gray-400" />
          </div>
          <div className="text-5xl font-bold text-blue-600 mb-2">
            {analysis.skills.length}
          </div>
          <p className="text-sm text-gray-600 mb-4">Technical and soft skills identified</p>
          <div className="flex items-center gap-2 text-sm">
            <TrendingUp className="w-4 h-4 text-green-600" />
            <span className="text-green-600 font-medium">Above average</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">AI Suggestions</h3>
            <Lightbulb className="w-5 h-5" />
          </div>
          <div className="text-5xl font-bold mb-2">{suggestions.length}</div>
          <p className="text-blue-100 text-sm mb-4">Actionable improvements identified</p>
          <button className="w-full bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-semibold py-2 rounded-lg transition-colors">
            View All Suggestions
          </button>
        </div>
      </div>

      {analysis.summary && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Professional Summary</h2>
          </div>
          <p className="text-gray-700 leading-relaxed text-lg">
            {analysis.summary}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Award className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Skills</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {analysis.skills.map((skill, index) => (
              <span
                key={index}
                className="px-3 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Job Roles Section */}
        {analysis.jobRoles && analysis.jobRoles.length > 0 && (
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-indigo-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Target Roles</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {analysis.jobRoles.map((role, index) => (
                <span
                  key={index}
                  className="px-3 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-purple-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">AI Suggestions</h2>
          </div>
          <div className="space-y-3">
            {suggestions.slice(0, 3).map((suggestion, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-gray-900 text-sm">{suggestion.title}</h4>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${getPriorityColor(suggestion.priority)}`}>
                    {suggestion.priority}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{suggestion.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>


      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
            <Briefcase className="w-5 h-5 text-green-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">Experience</h2>
        </div>
        <div className="space-y-4">
          {Array.isArray(analysis.experience) ? (
            analysis.experience.map((exp, index) => (
              <div key={index} className="p-5 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900 text-lg">{exp.title}</h3>
                  <span className="text-sm text-gray-500 font-medium">{exp.duration}</span>
                </div>
                <p className="text-blue-600 font-medium mb-3">{exp.company}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{exp.description}</p>
              </div>
            ))
          ) : (
            <div className="p-5 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{analysis.experience}</p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-yellow-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">Education</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {analysis.education.map((edu, index) => (
            <div key={index} className="p-5 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                <span className="text-sm text-gray-500">{edu.year}</span>
              </div>
              <p className="text-blue-600 font-medium mb-1">{edu.institution}</p>
              {edu.specialization && (
                <p className="text-sm text-gray-600 italic">{edu.specialization}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-1">Ready to find your perfect job match?</h3>
              <p className="text-sm text-gray-600">Compare your resume against job descriptions to see your compatibility</p>
            </div>
          </div>
          <button
            onClick={() => navigate('/job-matching')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors flex items-center gap-2"
          >
            Start Matching
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
