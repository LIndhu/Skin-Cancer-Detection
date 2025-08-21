
import React from 'react';
import type { AnalysisResult } from '../types';
import { LesionType } from '../types';

interface ResultsDisplayProps {
  result: AnalysisResult | null;
  isLoading: boolean;
  error: string | null;
  imageFile: File | null;
  onReset: () => void;
}

const LoadingSpinner: React.FC = () => (
  <div className="flex items-center justify-center space-x-2">
    <div className="w-4 h-4 rounded-full animate-pulse bg-blue-600"></div>
    <div className="w-4 h-4 rounded-full animate-pulse bg-blue-600" style={{ animationDelay: '0.2s' }}></div>
    <div className="w-4 h-4 rounded-full animate-pulse bg-blue-600" style={{ animationDelay: '0.4s' }}></div>
    <span className="ml-2 text-slate-600 font-medium">Analyzing...</span>
  </div>
);

const ResultCard: React.FC<{ title: string; children: React.ReactNode; className?: string }> = ({ title, children, className }) => (
  <div className={`bg-slate-50 border border-slate-200 rounded-lg p-4 ${className}`}>
    <h3 className="text-sm font-semibold text-slate-500 mb-2">{title}</h3>
    <div className="text-slate-800">{children}</div>
  </div>
);


export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result, isLoading, error, imageFile, onReset }) => {

  const getResultAppearance = () => {
    if (!result) return { bgColor: 'bg-slate-100', textColor: 'text-slate-800', borderColor: 'border-slate-300' };
    if (result.lesionType === LesionType.UNKNOWN) return { bgColor: 'bg-amber-100', textColor: 'text-amber-800', borderColor: 'border-amber-400' };
    return result.isMalignant
      ? { bgColor: 'bg-red-100', textColor: 'text-red-800', borderColor: 'border-red-400' }
      : { bgColor: 'bg-green-100', textColor: 'text-green-800', borderColor: 'border-green-400' };
  };
  
  const { bgColor, textColor, borderColor } = getResultAppearance();
  
  if (isLoading) {
    return (
      <div className="text-center py-10 flex flex-col items-center">
        <img 
          src={URL.createObjectURL(imageFile!)} 
          alt="Uploaded lesion" 
          className="max-h-48 w-auto object-contain rounded-lg shadow-md mb-6"
        />
        <LoadingSpinner />
        <p className="text-slate-500 mt-4">The AI is examining the image. This may take a moment.</p>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="text-center py-10">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-600" fill="none" viewBox="0-0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
        </div>
        <h2 className="text-xl font-bold text-slate-800">Analysis Failed</h2>
        <p className="text-slate-600 mt-2">{error}</p>
        <button onClick={onReset} className="mt-8 px-6 py-2 font-semibold text-white bg-blue-600 rounded-full hover:bg-blue-700 transition-colors">
          Try Again
        </button>
      </div>
    );
  }

  if (!result) return null;

  const malignancyText = result.lesionType === LesionType.UNKNOWN 
    ? '' 
    : result.isMalignant ? '(Likely Malignant)' : '(Likely Benign)';

  return (
    <div className="flex flex-col items-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Analysis Complete</h2>
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1 flex justify-center items-start">
                <img 
                  src={URL.createObjectURL(imageFile!)} 
                  alt="Analyzed lesion" 
                  className="max-h-64 w-auto object-contain rounded-lg shadow-lg border-4 border-white"
                />
            </div>
            <div className="md:col-span-2 space-y-4">
                <div className={`p-4 border-l-4 ${borderColor} ${bgColor} rounded-r-lg`}>
                    <h3 className={`font-bold text-xl ${textColor}`}>{result.lesionType}</h3>
                    <p className={`text-sm font-medium ${textColor} opacity-90`}>{malignancyText}</p>
                    <p className={`text-sm font-medium ${textColor} mt-2`}>
                      Confidence: {Math.round(result.confidence * 100)}%
                    </p>
                </div>

                <ResultCard title={`About ${result.lesionType}`}>
                    <p className="text-base">{result.lesionTypeExplanation}</p>
                </ResultCard>

                <ResultCard title="AI Explanation (XAI)">
                    <p className="text-base">{result.explanation}</p>
                </ResultCard>

                <ResultCard title="Recommendation">
                    <p className="text-base font-medium">{result.recommendation}</p>
                </ResultCard>
            </div>
        </div>

      <button
        onClick={onReset}
        className="mt-10 w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 font-bold text-white bg-blue-600 rounded-full shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200"
      >
        Start New Analysis
      </button>
    </div>
  );
};