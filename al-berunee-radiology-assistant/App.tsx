import React, { useState, useEffect } from 'react';
import InputPanel from './components/InputPanel';
import ReportPreview from './components/ReportPreview';
import { ScanType, ReportState } from './types';
import { generateReport } from './utils';

const App: React.FC = () => {
  const [input, setInput] = useState<string>('');
  const [detectedType, setDetectedType] = useState<ScanType | null>(null);
  const [report, setReport] = useState<ReportState>({
    scanType: null,
    sections: {},
    comment: '',
    measurements: {}
  });

  // Effect to regenerate report whenever input or detected type changes significantly,
  // but we usually want to wait for user to click Generate or typing to stop.
  // For a snappy feel, let's update on "Generate" click primarily, or we could debounce.
  // Here, we just rely on the generate function triggered by the button for definitive updates,
  // but we could also auto-preview. Let's stick to the button for explicit action or 
  // auto-update if we want real-time.
  
  const handleGenerate = () => {
    if (detectedType) {
      const newReport = generateReport(detectedType, input);
      setReport(newReport);
    }
  };

  const handleCopy = () => {
    const reportElem = document.getElementById('report-content');
    if (reportElem) {
        // Simple text copy for now
        const text = reportElem.innerText;
        navigator.clipboard.writeText(text).then(() => {
            alert("Report copied to clipboard!");
        });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-blue-900 text-white p-4 shadow-md no-print">
        <div className="container mx-auto flex justify-between items-center">
            <div className="flex items-center gap-2">
                <div className="bg-white text-blue-900 p-1 rounded font-bold text-xl">AB</div>
                <h1 className="text-xl font-bold tracking-wide">Al Berunee Technology <span className="font-normal text-blue-200">| Radiology Assistant</span></h1>
            </div>
            <div className="text-sm text-blue-200">
                v1.0.0
            </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto p-4 md:p-6 gap-6 grid grid-cols-1 lg:grid-cols-2">
        {/* Left Col: Input */}
        <div className="h-[600px] lg:h-[calc(100vh-140px)] min-h-[500px]">
            <InputPanel 
                input={input} 
                setInput={setInput} 
                onGenerate={handleGenerate} 
                detectedType={detectedType}
                setDetectedType={setDetectedType}
            />
        </div>

        {/* Right Col: Preview */}
        <div className="h-[600px] lg:h-[calc(100vh-140px)] min-h-[500px]">
            <ReportPreview report={report} onCopy={handleCopy} />
        </div>
      </main>
    </div>
  );
};

export default App;
