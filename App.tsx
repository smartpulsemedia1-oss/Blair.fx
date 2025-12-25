
import React, { useState, useCallback } from 'react';
import { ChartImage, AnalysisResponse } from './types';
import ChartUploader from './components/ChartUploader';
import AnalysisResult from './components/AnalysisResult';
import { analyzeCharts } from './services/geminiService';

const App: React.FC = () => {
  const [charts, setCharts] = useState<ChartImage[]>([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = useCallback((timeframe: '4H' | '1H' | '15M', base64: string, fileName: string) => {
    setCharts(prev => {
      const filtered = prev.filter(c => c.timeframe !== timeframe);
      return [...filtered, { timeframe, base64Data: base64, fileName }];
    });
  }, []);

  const getPreview = (timeframe: string) => {
    return charts.find(c => c.timeframe === timeframe)?.base64Data || null;
  };

  const handleAnalyze = async () => {
    if (charts.length < 3) {
      setError("Please upload screenshots for all 3 timeframes (4H, 1H, 15M).");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // Sort charts to ensure specific order: 4H, 1H, 15M
      const sortedCharts = [
        charts.find(c => c.timeframe === '4H')!,
        charts.find(c => c.timeframe === '1H')!,
        charts.find(c => c.timeframe === '15M')!
      ];
      const data = await analyzeCharts(sortedCharts);
      setResult(data);
    } catch (err: any) {
      setError(err.message || "Something went wrong during analysis.");
    } finally {
      setLoading(false);
    }
  };

  const isReady = charts.length === 3;

  return (
    <div className="min-h-screen pb-20">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 glass-panel border-b border-white/10 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white">
            TS
          </div>
          <div>
            <h1 className="text-lg font-bold text-white leading-tight">TrendSentry</h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">MT5 Intelligence AI</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-4 text-xs font-medium text-slate-400">
          <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span> Smart Money Concepts</span>
          <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Order Blocks</span>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 mt-10">
        <div className="mb-10 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Precision MT5 Chart Scanner</h2>
          <p className="text-slate-400 leading-relaxed">
            Upload your screenshots for a top-down technical analysis. Our vision AI detects market structure, 
            identifies institutional order blocks, and suggests precise entry models.
          </p>
        </div>

        {/* Input Section */}
        <section className="glass-panel rounded-3xl p-8 border-slate-800 mb-10 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <ChartUploader timeframe="4H" onUpload={(b, f) => handleUpload('4H', b, f)} previewUrl={getPreview('4H')} />
            <ChartUploader timeframe="1H" onUpload={(b, f) => handleUpload('1H', b, f)} previewUrl={getPreview('1H')} />
            <ChartUploader timeframe="15M" onUpload={(b, f) => handleUpload('15M', b, f)} previewUrl={getPreview('15M')} />
          </div>

          {error && (
            <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-sm flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          <button
            onClick={handleAnalyze}
            disabled={!isReady || loading}
            className={`
              w-full py-4 rounded-xl font-bold text-sm uppercase tracking-widest transition-all duration-300
              flex items-center justify-center gap-2
              ${!isReady || loading 
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700' 
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:scale-[1.01] active:scale-[0.99]'}
            `}
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                Analyzing Market Context...
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Generate Bias Report
              </>
            )}
          </button>
        </section>

        {/* Results Section */}
        {loading && (
          <div className="py-12 space-y-6 text-center animate-pulse">
            <div className="h-4 bg-slate-800 rounded w-3/4 mx-auto"></div>
            <div className="h-4 bg-slate-800 rounded w-1/2 mx-auto"></div>
            <div className="grid grid-cols-3 gap-4">
              <div className="h-32 bg-slate-800 rounded-xl"></div>
              <div className="h-32 bg-slate-800 rounded-xl"></div>
              <div className="h-32 bg-slate-800 rounded-xl"></div>
            </div>
          </div>
        )}

        {result && <AnalysisResult data={result} />}
      </main>

      {/* Footer Branding */}
      <footer className="mt-20 py-10 border-t border-slate-800/50 text-center text-slate-500 text-xs">
        <p>&copy; 2024 TrendSentry AI Engine. Precision Trading Logic.</p>
        <p className="mt-2 text-slate-600">Note: Trading involves significant risk. All AI analysis should be used for educational purposes.</p>
      </footer>
    </div>
  );
};

export default App;
