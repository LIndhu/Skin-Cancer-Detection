
import React from 'react';

const WarningIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.21 3.001-1.742 3.001H4.42c-1.532 0-2.492-1.667-1.742-3.001l5.58-9.92zM10 13a1 1 0 110-2 1 1 0 010 2zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
  </svg>
);


export const Disclaimer: React.FC = () => {
  return (
    <footer className="mt-10">
      <div className="max-w-4xl mx-auto p-4 bg-amber-100 border-l-4 border-amber-500 text-amber-800 rounded-r-lg shadow-sm">
        <div className="flex items-start">
          <WarningIcon />
          <div>
            <h3 className="font-bold">Important Disclaimer</h3>
            <p className="text-sm mt-1">
              DermDetect is an AI-powered informational tool and is <span className="font-bold">not a substitute for professional medical diagnosis</span>, advice, or treatment. The analysis provided is for educational purposes only. Always consult a qualified healthcare provider with any questions you may have regarding a medical condition.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};