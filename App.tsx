
import React, { useState, useCallback } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { ResultsDisplay } from './components/ResultsDisplay';
import { Disclaimer } from './components/Disclaimer';
import { analyzeSkinLesion } from './services/geminiService';
import type { AnalysisResult } from './types';

const App: React.FC = () => {
  const [image, setImage] = useState<File | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File, base64: string) => {
    setImage(file);
    setImageBase64(base64);
    setResult(null);
    setError(null);
  };
  
  const handleAnalyzeClick = useCallback(async () => {
    if (!imageBase64) {
      setError('Please upload an image first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const analysisResult = await analyzeSkinLesion(imageBase64);
      setResult(analysisResult);
    } catch (err) {
      console.error('Analysis error:', err);
      if (err instanceof Error) {
        setError(`Analysis failed: ${err.message}`);
      } else {
        setError('An error occurred during analysis. The model may be unable to process this image. Please try another one.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [imageBase64]);

  const handleReset = () => {
    setImage(null);
    setImageBase64(null);
    setResult(null);
    setError(null);
    setIsLoading(false);
  };

  return (
    <div className="bg-slate-50 min-h-screen font-sans text-slate-800 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <div className="inline-block p-3 bg-blue-100 rounded-full mb-4">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 10l.01.01" />
            </svg>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight">DermDetect</h1>
          <p className="text-lg text-slate-600 mt-2 max-w-2xl mx-auto">AI-Powered Skin Lesion Analysis</p>
        </header>

        <main className="bg-white rounded-2xl shadow-xl p-6 sm:p-10 border border-slate-200">
          {!result && !isLoading && (
             <ImageUploader 
               onImageUpload={handleImageUpload} 
               onAnalyze={handleAnalyzeClick}
               imageFile={image}
            />
          )}

          {(isLoading || result || error) && (
            <ResultsDisplay 
              result={result} 
              isLoading={isLoading} 
              error={error}
              imageFile={image}
              onReset={handleReset}
            />
          )}

        </main>
        
        <Disclaimer />
      </div>
    </div>
  );
};

export default App;