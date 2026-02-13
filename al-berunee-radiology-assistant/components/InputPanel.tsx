import React, { useState, useEffect } from 'react';
import { ScanType } from '../types';
import TemplateSelector from './TemplateSelector';
import { detectScanType } from '../utils';

interface InputPanelProps {
  input: string;
  setInput: (val: string) => void;
  onGenerate: () => void;
  detectedType: ScanType | null;
  setDetectedType: (type: ScanType) => void;
}

const InputPanel: React.FC<InputPanelProps> = ({ input, setInput, onGenerate, detectedType, setDetectedType }) => {
  
  // Auto-detect type when input changes, unless manually set
  useEffect(() => {
    if (input.length > 3) {
      const type = detectScanType(input);
      if (type) setDetectedType(type);
    }
  }, [input, setDetectedType]);

  const handleClear = () => {
    setInput('');
    setDetectedType(ScanType.WHOLE_ABDOMEN); // Reset to default-ish or null
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md h-full flex flex-col">
      <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
        Input Findings
      </h2>

      <TemplateSelector selected={detectedType} onChange={setDetectedType} />

      <div className="flex-1 flex flex-col mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Clinical Notes / Findings
        </label>
        <textarea
          className="flex-1 w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm"
          placeholder="e.g. Whole abdomen, fatty liver grade 1, GB stone..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <p className="text-xs text-gray-500 mt-2">
          Type keywords like "7 weeks", "fatty liver", "appendicitis" to auto-fill the report.
        </p>
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleClear}
          className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
        >
          Clear
        </button>
        <button
          onClick={onGenerate}
          className="flex-1 px-4 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 shadow-md transition-all active:scale-95 flex justify-center items-center gap-2"
        >
          <span>Generate Report</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default InputPanel;
