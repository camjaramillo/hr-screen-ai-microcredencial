import React, { useState } from 'react';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import JobForm from './components/JobForm';
import Results from './components/Results';
import { JobRequirements, CandidateResult, ProcessingStats, AIRecommendations } from './types';
import { extractTextFromPDF } from './services/pdfService';
import { analyzeCandidate, generateStrategicRecommendations } from './services/geminiService';
import { exportToExcel } from './services/excelService';
import { Loader2, Play } from 'lucide-react';

const App: React.FC = () => {
  // State
  const [files, setFiles] = useState<File[]>([]);
  const [reqs, setReqs] = useState<JobRequirements>({
    title: '',
    requiredSkills: '',
    niceToHaveSkills: '',
    minExperience: 2,
    minEducation: 'Bachelor Degree',
    language: '',
  });
  
  const [results, setResults] = useState<CandidateResult[]>([]);
  const [recommendations, setRecommendations] = useState<AIRecommendations | null>(null);
  const [stats, setStats] = useState<ProcessingStats>({
    total: 0,
    processed: 0,
    interviewCount: 0,
    avgMatch: 0,
    status: 'idle',
  });

  // Handlers
  const handleProcess = async () => {
    if (files.length === 0) return alert("Please upload at least one CV.");
    if (!reqs.title) return alert("Please enter a job title.");

    setStats({ ...stats, total: files.length, processed: 0, status: 'processing', errorMessage: undefined });
    setResults([]);
    setRecommendations(null);

    const tempResults: CandidateResult[] = [];

    try {
      // Process files sequentially to manage API rate limits broadly (though Gemini 2.5 Flash has high limits)
      // For a production app, we'd likely do small batches (e.g., Promise.all with chunks of 3)
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        
        try {
          // 1. Extract Text
          const text = await extractTextFromPDF(file);
          
          // 2. Analyze with Gemini
          const analysis = await analyzeCandidate(text, file.name, reqs);
          tempResults.push(analysis);

          // Update Progress
          setResults([...tempResults]);
          setStats(prev => ({
            ...prev,
            processed: prev.processed + 1,
          }));

        } catch (err) {
          console.error(`Failed to process ${file.name}`, err);
          // Continue with other files, but maybe mark this one as error in a real app
        }
      }

      // 3. Calculate Aggregates
      const interviewCount = tempResults.filter(r => r.decision === 'Interview').length;
      const avgMatch = tempResults.length > 0 
        ? tempResults.reduce((acc, curr) => acc + curr.matchScore, 0) / tempResults.length 
        : 0;

      // 4. Get Strategic Recs
      if (tempResults.length > 0) {
        const recs = await generateStrategicRecommendations(tempResults, reqs);
        setRecommendations(recs);
      }

      setStats({
        total: files.length,
        processed: files.length,
        interviewCount,
        avgMatch,
        status: 'completed'
      });

    } catch (error) {
      console.error("Batch processing error", error);
      setStats(prev => ({ ...prev, status: 'error', errorMessage: "An unexpected error occurred during processing." }));
    }
  };

  const handleDownload = () => {
    exportToExcel(results, reqs.title);
  };

  const isProcessing = stats.status === 'processing';

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <Header />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="space-y-8">
          
          {/* INPUT SECTION */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-2">
              <FileUpload 
                files={files} 
                setFiles={setFiles} 
                disabled={isProcessing} 
              />
            </div>
            <div className="lg:col-span-3">
              <JobForm 
                reqs={reqs} 
                setReqs={setReqs} 
                disabled={isProcessing} 
              />
            </div>
          </div>

          {/* ACTION BUTTON */}
          <div className="flex justify-end border-t border-slate-200 pt-6">
            {stats.status !== 'completed' && (
              <button
                onClick={handleProcess}
                disabled={isProcessing || files.length === 0}
                className={`
                  flex items-center space-x-2 text-lg font-semibold py-3 px-8 rounded-xl shadow-lg transition-all transform active:scale-95
                  ${isProcessing || files.length === 0 
                    ? 'bg-slate-300 text-slate-500 cursor-not-allowed' 
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white hover:shadow-indigo-200'}
                `}
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Processing {stats.processed} / {stats.total}...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5 fill-current" />
                    <span>Start Analysis</span>
                  </>
                )}
              </button>
            )}
          </div>

          {/* RESULTS SECTION */}
          {stats.status === 'completed' && (
            <div className="border-t border-slate-200 pt-8">
              <Results 
                stats={stats} 
                results={results} 
                recommendations={recommendations}
                onDownload={handleDownload} 
              />
            </div>
          )}

          {/* ERROR MESSAGE */}
          {stats.status === 'error' && (
            <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
              {stats.errorMessage || "Something went wrong."}
            </div>
          )}

        </div>
      </main>
    </div>
  );
};

export default App;