import React from 'react';
import { CandidateResult, AIRecommendations, ProcessingStats } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Download, CheckCircle, XCircle, TrendingUp, Lightbulb } from 'lucide-react';

interface ResultsProps {
  stats: ProcessingStats;
  results: CandidateResult[];
  recommendations: AIRecommendations | null;
  onDownload: () => void;
}

const COLORS = ['#4F46E5', '#E2E8F0']; // Indigo, Slate-200

const Results: React.FC<ResultsProps> = ({ stats, results, recommendations, onDownload }) => {
  
  const pieData = [
    { name: 'Interview', value: stats.interviewCount },
    { name: 'Pass', value: stats.total - stats.interviewCount },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800">3. Analysis Results</h2>
        <button
          onClick={onDownload}
          className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg shadow transition-all"
        >
          <Download className="w-4 h-4" />
          <span>Download Excel Report</span>
        </button>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between">
          <span className="text-slate-500 text-sm font-medium">Total Processed</span>
          <div className="flex items-end justify-between mt-2">
            <span className="text-3xl font-bold text-slate-900">{stats.total}</span>
            <div className="h-8 w-8 bg-slate-100 rounded-full flex items-center justify-center">
              <span className="text-xs text-slate-600">CVs</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between">
          <span className="text-slate-500 text-sm font-medium">Candidates to Interview</span>
          <div className="flex items-end justify-between mt-2">
            <span className="text-3xl font-bold text-indigo-600">{stats.interviewCount}</span>
            <div className="h-12 w-24">
               <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="100%"
                    startAngle={180}
                    endAngle={0}
                    innerRadius={15}
                    outerRadius={30}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-between">
          <span className="text-slate-500 text-sm font-medium">Avg. Match Score</span>
          <div className="flex items-end justify-between mt-2">
            <span className="text-3xl font-bold text-slate-900">{Math.round(stats.avgMatch)}%</span>
            <TrendingUp className="w-6 h-6 text-green-500 mb-1" />
          </div>
        </div>
      </div>

      {/* AI Recommendations */}
      {recommendations && (
        <div className="bg-gradient-to-br from-indigo-50 to-white p-6 rounded-xl border border-indigo-100 shadow-sm">
           <div className="flex items-center space-x-2 mb-4">
              <Lightbulb className="w-5 h-5 text-indigo-600" />
              <h3 className="text-lg font-semibold text-slate-900">AI Strategic Insights</h3>
           </div>
           <div className="grid gap-4 md:grid-cols-3">
              <div className="bg-white p-4 rounded-lg border border-indigo-50 shadow-sm text-sm text-slate-600">
                <strong className="block text-indigo-900 mb-1">Insight 1</strong>
                {recommendations.rec1}
              </div>
              <div className="bg-white p-4 rounded-lg border border-indigo-50 shadow-sm text-sm text-slate-600">
                <strong className="block text-indigo-900 mb-1">Insight 2</strong>
                {recommendations.rec2}
              </div>
              <div className="bg-white p-4 rounded-lg border border-indigo-50 shadow-sm text-sm text-slate-600">
                <strong className="block text-indigo-900 mb-1">Insight 3</strong>
                {recommendations.rec3}
              </div>
           </div>
        </div>
      )}

      {/* List Preview (Top 5) */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <h3 className="font-semibold text-slate-800">Candidates Preview</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Candidate</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Match</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Exp (Yrs)</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Decision</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Reason</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {results.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{r.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex items-center">
                      <span className={`font-bold mr-2 ${r.matchScore > 70 ? 'text-green-600' : 'text-slate-600'}`}>
                        {r.matchScore}%
                      </span>
                      <div className="w-16 bg-slate-200 rounded-full h-1.5">
                        <div className={`h-1.5 rounded-full ${r.matchScore > 70 ? 'bg-green-500' : 'bg-slate-400'}`} style={{ width: `${r.matchScore}%` }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{r.totalExperience}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {r.decision === 'Interview' ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        <CheckCircle className="w-3 h-3 mr-1" /> Interview
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                        <XCircle className="w-3 h-3 mr-1" /> No Interview
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500 max-w-xs truncate" title={r.reason}>
                    {r.reason}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Results;