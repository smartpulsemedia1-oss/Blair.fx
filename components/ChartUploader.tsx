
import React from 'react';
import { Timeframe } from '../types';

interface ChartUploaderProps {
  timeframe: Timeframe;
  onUpload: (base64: string, fileName: string) => void;
  previewUrl: string | null;
}

const ChartUploader: React.FC<ChartUploaderProps> = ({ timeframe, onUpload, previewUrl }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpload(reader.result as string, file.name);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between items-center px-1">
        <span className="text-sm font-semibold text-slate-400">{timeframe} Chart</span>
        {previewUrl && (
          <span className="text-[10px] bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full border border-green-500/30">
            Ready
          </span>
        )}
      </div>
      
      <label className={`
        relative group cursor-pointer overflow-hidden rounded-xl border-2 border-dashed transition-all
        h-40 flex flex-col items-center justify-center gap-2
        ${previewUrl ? 'border-indigo-500/50 bg-indigo-500/5' : 'border-slate-700 hover:border-indigo-500/50 hover:bg-slate-800'}
      `}>
        {previewUrl ? (
          <>
            <img src={previewUrl} alt={timeframe} className="absolute inset-0 w-full h-full object-cover opacity-40" />
            <div className="relative z-10 flex flex-col items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              <span className="text-xs font-medium text-indigo-300 mt-1">Change {timeframe} Image</span>
            </div>
          </>
        ) : (
          <>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-slate-500 group-hover:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span className="text-xs text-slate-400 group-hover:text-slate-300">Upload {timeframe} Chart</span>
          </>
        )}
        <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
      </label>
    </div>
  );
};

export default ChartUploader;
