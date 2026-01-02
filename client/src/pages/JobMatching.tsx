import { useState } from 'react';
import {
  Target,
  Sparkles,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Award,
  Briefcase,
} from 'lucide-react';

// import { mockJobMatches } from '../utils/mockData'; // Removed

interface JobMatch {
  id: string;
  jobTitle: string;
  company: string;
  matchPercentage: number;
  matchedSkills: string[];
  missingSkills: string[];
  analyzedDate: string;
}

export default function JobMatching() {
  const [jobDescription, setJobDescription] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [company, setCompany] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [matches, setMatches] = useState<JobMatch[]>([]);
  const [selectedMatch, setSelectedMatch] = useState<JobMatch | null>(null);

  const handleAnalyze = async () => {
    setAnalyzing(true);
    // Simulate API call or processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // In a real app, this would be the response from the backend
    // For now we just set an empty state as requested
    setMatches([]);
    setSelectedMatch(null);

    setAnalyzing(false);
    setShowResults(true);
  };
  // ... (helper functions getMatchColor, getMatchBgColor remain same if needed, or can be kept)

  const getMatchColor = (percentage: number) => {
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getMatchBgColor = (percentage: number) => {
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  if (showResults) {
    return (
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Job Match Results</h1>
            <p className="text-gray-600">Analysis complete for your job matching request</p>
          </div>
          <button
            onClick={() => {
              setShowResults(false);
              setJobDescription('');
              setJobTitle('');
              setCompany('');
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            New Analysis
          </button>
        </div>

        {matches.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
            <Target className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No matches found</h3>
            <p className="text-gray-600">Try adjusting your job description or title</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {matches.map((match) => (
              <button
                key={match.id}
                onClick={() => setSelectedMatch(match)}
                className={`text-left bg-white rounded-xl border-2 p-6 transition-all hover:shadow-lg ${selectedMatch?.id === match.id
                    ? 'border-blue-500 shadow-lg'
                    : 'border-gray-200'
                  }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 mb-1">{match.jobTitle}</h3>
                    <p className="text-sm text-blue-600 font-medium">{match.company}</p>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="flex items-end gap-2 mb-2">
                    <span className={`text-3xl font-bold ${getMatchColor(match.matchPercentage)}`}>
                      {match.matchPercentage}%
                    </span>
                    <span className="text-gray-500 text-sm mb-1">match</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${getMatchBgColor(match.matchPercentage)}`}
                      style={{ width: `${match.matchPercentage}%` }}
                    ></div>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1 text-green-600">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{match.matchedSkills.length} matched</span>
                  </div>
                  <div className="flex items-center gap-1 text-red-600">
                    <XCircle className="w-4 h-4" />
                    <span>{match.missingSkills.length} missing</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}



        {selectedMatch && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Matched Skills</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedMatch.matchedSkills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-2 bg-green-50 text-green-700 rounded-lg text-sm font-medium border border-green-200 flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {skill}
                  </span>
                ))}
              </div>
              <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm text-green-800">
                  <strong>Great news!</strong> You have {selectedMatch.matchedSkills.length} skills that
                  match this job description.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <XCircle className="w-5 h-5 text-red-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Skills Gap</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedMatch.missingSkills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-2 bg-red-50 text-red-700 rounded-lg text-sm font-medium border border-red-200 flex items-center gap-2"
                  >
                    <XCircle className="w-4 h-4" />
                    {skill}
                  </span>
                ))}
              </div>
              <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <p className="text-sm text-yellow-800">
                  <strong>Tip:</strong> Consider learning these {selectedMatch.missingSkills.length} skills
                  to improve your match score.
                </p>
              </div>
            </div>
          </div>
        )}

        {selectedMatch && (
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2">Overall Assessment</h3>
                <p className="text-blue-100 mb-4">
                  Based on your resume analysis, you have a {selectedMatch.matchPercentage}% compatibility
                  with this position. {selectedMatch.matchPercentage >= 80
                    ? 'You are an excellent candidate for this role!'
                    : selectedMatch.matchPercentage >= 60
                      ? 'You meet most of the requirements for this role.'
                      : 'Consider gaining more experience in the missing skills before applying.'}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="text-2xl font-bold mb-1">{selectedMatch.matchPercentage}%</div>
                    <div className="text-sm text-blue-100">Overall Match</div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="text-2xl font-bold mb-1">{selectedMatch.matchedSkills.length}</div>
                    <div className="text-sm text-blue-100">Skills Matched</div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="text-2xl font-bold mb-1">{selectedMatch.missingSkills.length}</div>
                    <div className="text-sm text-blue-100">Skills to Learn</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Job Matching</h1>
        <p className="text-gray-600">
          Enter job details to see how well your resume matches the requirements
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-8 space-y-6">
        <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-semibold text-gray-900 mb-1">AI-Powered Matching</h4>
            <p className="text-sm text-gray-600">
              Our AI will analyze the job requirements and compare them with your resume to provide
              a detailed compatibility score and skill gap analysis.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="jobTitle" className="block text-sm font-medium text-gray-700 mb-2">
              Job Title <span className="text-red-500">*</span>
            </label>
            <input
              id="jobTitle"
              type="text"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              placeholder="e.g., Senior Full Stack Developer"
            />
          </div>

          <div>
            <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
              Company Name <span className="text-red-500">*</span>
            </label>
            <input
              id="company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              placeholder="e.g., Google"
            />
          </div>
        </div>

        <div>
          <label htmlFor="jobDescription" className="block text-sm font-medium text-gray-700 mb-2">
            Job Description <span className="text-red-500">*</span>
          </label>
          <textarea
            id="jobDescription"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            rows={12}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
            placeholder="Paste the complete job description here, including requirements, responsibilities, and desired skills..."
          />
          <p className="text-sm text-gray-500 mt-2">
            {jobDescription.length} characters • Include as much detail as possible for better results
          </p>
        </div>

        <div className="flex gap-4">
          <button
            onClick={handleAnalyze}
            disabled={!jobTitle || !company || !jobDescription || analyzing}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {analyzing ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Analyzing...
              </>
            ) : (
              <>
                <Target className="w-5 h-5" />
                Analyze Match
              </>
            )}
          </button>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
        <div className="flex items-start gap-4">
          <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Tips for better results:</h4>
            <ul className="space-y-1 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>Include the complete job description with all requirements and qualifications</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>Make sure technical skills and required experience are listed clearly</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>Include both required and preferred qualifications for accurate matching</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
