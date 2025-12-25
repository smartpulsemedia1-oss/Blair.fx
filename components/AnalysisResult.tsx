
import React from 'react';
import { AnalysisResponse } from '../types';

interface AnalysisResultProps {
  data: AnalysisResponse;
}

const AnalysisResult: React.FC<AnalysisResultProps> = ({ data }) => {
  const getBiasColor = (bias: string) => {
    if (bias.toUpperCase().includes('BULLISH')) return 'text-emerald-400';
    if (bias.toUpperCase().includes('BEARISH')) return 'text-rose-400';
    return 'text-amber-400';
  };

  const getBiasBg = (bias: string) => {
    if (bias.toUpperCase().includes('BULLISH')) return 'bg-emerald-500/10 border-emerald-500/20';
    if (bias.toUpperCase().includes('BEARISH')) return 'bg-rose-500/10 border-rose-500/20';
    return 'bg-amber-500/10 border-amber-500/20';
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {data.biases.map((b) => (
          <div key={b.timeframe} className={`p-4 rounded-xl border ${getBiasBg(b.bias)}`}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{b.timeframe} Bias</span>
              <span className={`text-sm font-bold ${getBiasColor(b.bias)}`}>{b.bias}</span>
            </div>
            <p className="text-sm text-slate-300 line-clamp-3 leading-relaxed">{b.justification}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Order Block Section */}
        <div className="glass-panel rounded-2xl p-6 border-slate-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-indigo-500/20 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-100">Order Block Analysis</h3>
          </div>

          {data.orderBlock.present ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                  <span className="block text-[10px] text-slate-500 uppercase font-bold mb-1">Type</span>
                  <span className={`text-sm font-bold ${getBiasColor(data.orderBlock.type === 'Demand' ? 'BULLISH' : 'BEARISH')}`}>
                    {data.orderBlock.type} Zone
                  </span>
                </div>
                <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                  <span className="block text-[10px] text-slate-500 uppercase font-bold mb-1">Strength</span>
                  <span className="text-sm font-bold text-slate-200">{data.orderBlock.strength}</span>
                </div>
              </div>
              <div>
                <span className="block text-[10px] text-slate-500 uppercase font-bold mb-1">Price Range</span>
                <span className="mono text-lg font-medium text-indigo-300">{data.orderBlock.priceRange}</span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed italic border-l-2 border-indigo-500/50 pl-4">
                {data.orderBlock.details}
              </p>
            </div>
          ) : (
            <div className="py-8 text-center text-slate-500">
              No significant Order Block detected in the current views.
            </div>
          )}
        </div>

        {/* Trade Model Section */}
        <div className="glass-panel rounded-2xl p-6 border-slate-700 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Confidence</span>
              <span className="text-2xl font-bold text-indigo-400">{data.overallConfidence}%</span>
            </div>
          </div>

          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-emerald-500/20 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-100">Recommended Model</h3>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between items-center py-2 border-b border-slate-700">
                <span className="text-sm text-slate-400 font-medium">Entry</span>
                <span className="mono text-emerald-400 font-bold">{data.entryModel.entry}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-700">
                <span className="text-sm text-slate-400 font-medium">Stop Loss</span>
                <span className="mono text-rose-400 font-bold">{data.entryModel.stopLoss}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-700">
                <span className="text-sm text-slate-400 font-medium">Take Profit</span>
                <span className="mono text-indigo-300 font-bold">{data.entryModel.takeProfit}</span>
              </div>
            </div>
            <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50">
              <span className="block text-[10px] text-slate-500 uppercase font-bold mb-2">Confluence Logic</span>
              <p className="text-sm text-slate-300 leading-relaxed">{data.confluence}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisResult;
