import { useState } from 'react';
import { Clock, FileText, Target, TrendingUp, Download, Eye, Trash2, Calendar } from 'lucide-react';
// import { mockAnalysisHistory } from '../utils/mockData'; // Removed
import { JobMatch } from '../types';

export default function History() {
  const [filter, setFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');
  const [history, setHistory] = useState<JobMatch[]>([]);

  const getMatchColor = (percentage: number) => {
    if (percentage >= 80) return 'text-green-600 bg-green-50 border-green-200';
    if (percentage >= 60) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const getFilteredHistory = () => {
    if (filter === 'all') return history;
    if (filter === 'high') return history.filter((h) => h.matchPercentage >= 80);
    if (filter === 'medium')
      return history.filter((h) => h.matchPercentage >= 60 && h.matchPercentage < 80);
    return history.filter((h) => h.matchPercentage < 60);
  };

  const filteredHistory = getFilteredHistory();

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Analysis History</h1>
        <p className="text-gray-600">View all your past resume analyses and job matches</p>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-2">
            <FileText className="w-5 h-5 text-blue-600" />
            <TrendingUp className="w-4 h-4 text-green-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">{history.length}</div>
          <div className="text-sm text-gray-600">Total Analyses</div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-2">
            <Target className="w-5 h-5 text-green-600" />
            <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
              High
            </span>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {history.filter(h => h.matchPercentage >= 80).length}
          </div>
          <div className="text-sm text-gray-600">80%+ Match</div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-2">
            <Target className="w-5 h-5 text-yellow-600" />
            <span className="text-xs font-medium text-yellow-600 bg-yellow-50 px-2 py-1 rounded-full">
              Medium
            </span>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {history.filter(h => h.matchPercentage >= 60 && h.matchPercentage < 80).length}
          </div>
          <div className="text-sm text-gray-600">60-79% Match</div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-2">
            <Target className="w-5 h-5 text-red-600" />
            <span className="text-xs font-medium text-red-600 bg-red-50 px-2 py-1 rounded-full">
              Low
            </span>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">
            {history.filter(h => h.matchPercentage < 60).length}
          </div>
          <div className="text-sm text-gray-600">Below 60%</div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">All Analyses</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('high')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'high'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
            >
              High Match
            </button>
            <button
              onClick={() => setFilter('medium')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'medium'
                ? 'bg-yellow-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
            >
              Medium Match
            </button>
            <button
              onClick={() => setFilter('low')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'low'
                ? 'bg-red-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
            >
              Low Match
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {filteredHistory.map((item) => (
            <div
              key={item.id}
              className="p-5 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileText className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 text-lg mb-1">{item.jobTitle}</h3>
                      <p className="text-blue-600 font-medium mb-2">{item.company}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{item.analyzedDate}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Target className="w-4 h-4" />
                          <span>{item.matchedSkills.length} matched skills</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 ml-4">
                  <div className="text-right">
                    <div
                      className={`text-3xl font-bold mb-1 ${item.matchPercentage >= 80
                        ? 'text-green-600'
                        : item.matchPercentage >= 60
                          ? 'text-yellow-600'
                          : 'text-red-600'
                        }`}
                    >
                      {item.matchPercentage}%
                    </div>
                    <div
                      className={`text-xs font-medium px-3 py-1 rounded-full border ${getMatchColor(
                        item.matchPercentage
                      )}`}
                    >
                      {item.matchPercentage >= 80
                        ? 'High Match'
                        : item.matchPercentage >= 60
                          ? 'Medium Match'
                          : 'Low Match'}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <button className="p-2 bg-blue-100 hover:bg-blue-200 text-blue-600 rounded-lg transition-colors">
                      <Eye className="w-5 h-5" />
                    </button>
                    <button className="p-2 bg-green-100 hover:bg-green-200 text-green-600 rounded-lg transition-colors">
                      <Download className="w-5 h-5" />
                    </button>
                    <button className="p-2 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg transition-colors">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredHistory.length === 0 && (
          <div className="text-center py-12">
            <Clock className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No analyses found</h3>
            <p className="text-gray-600">Try adjusting your filter or upload a new resume</p>
          </div>
        )}
      </div>
    </div>
  );
}
