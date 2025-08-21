
import React, { useState, useCallback } from 'react';

interface ImageUploaderProps {
  onImageUpload: (file: File, base64: string) => void;
  onAnalyze: () => void;
  imageFile: File | null;
}

const UploadIcon: React.FC = () => (
  <svg className="w-12 h-12 mx-auto text-slate-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);


export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, onAnalyze, imageFile }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = (files: FileList | null) => {
    if (files && files[0]) {
      const file = files[0];
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64String = (reader.result as string).split(',')[1];
          setPreview(reader.result as string);
          onImageUpload(file, base64String);
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };
  
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFileChange(e.dataTransfer.files);
  };

  return (
    <div className="flex flex-col items-center">
      <div 
        className={`w-full p-4 border-2 border-dashed rounded-lg transition-colors duration-200 ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-slate-300 hover:border-blue-400'}`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <input
          type="file"
          id="file-upload"
          className="hidden"
          accept="image/png, image/jpeg, image/webp"
          onChange={(e) => handleFileChange(e.target.files)}
        />
        <label htmlFor="file-upload" className="cursor-pointer w-full">
            {preview ? (
                <div className="flex flex-col items-center text-center">
                    <img src={preview} alt="Skin lesion preview" className="max-h-64 w-auto object-contain rounded-lg shadow-md mb-4"/>
                    <p className="text-slate-700 font-medium">{imageFile?.name}</p>
                    <span className="text-sm text-blue-600 font-semibold hover:underline">Click or drag to change image</span>
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                    <UploadIcon />
                    <p className="mt-2 text-lg font-semibold text-slate-700">Drag & drop your image here</p>
                    <p className="mt-1 text-sm text-slate-500">or <span className="text-blue-600 font-semibold">browse files</span></p>
                    <p className="mt-4 text-xs text-slate-400">PNG, JPG, WEBP up to 10MB</p>
                </div>
            )}
        </label>
      </div>

      <button
        onClick={onAnalyze}
        disabled={!imageFile}
        className="mt-8 w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 font-bold text-white bg-blue-600 rounded-full shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 disabled:bg-slate-300 disabled:cursor-not-allowed disabled:shadow-none"
      >
        Analyze Image
      </button>
    </div>
  );
};