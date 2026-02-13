import React from 'react';
import { ReportState } from '../types';
import { TEMPLATES } from '../data';

interface ReportPreviewProps {
  report: ReportState;
  onCopy: () => void;
}

const ReportPreview: React.FC<ReportPreviewProps> = ({ report, onCopy }) => {
  const template = TEMPLATES.find(t => t.id === report.scanType);

  if (!report.scanType || !template) {
    return (
      <div className="h-full flex items-center justify-center text-gray-400 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50">
        <p>Report preview will appear here</p>
      </div>
    );
  }

  // Format current date
  const dateStr = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  const timeStr = new Date().toLocaleTimeString('en-US');

  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden h-full flex flex-col">
      <div className="p-4 bg-gray-800 text-white flex justify-between items-center no-print">
        <h2 className="text-lg font-semibold">Report Preview</h2>
        <button
          onClick={onCopy}
          className="px-3 py-1 bg-blue-600 hover:bg-blue-500 rounded text-sm font-medium transition-colors"
        >
          Copy Text
        </button>
      </div>
      
      <div id="report-content" className="p-8 overflow-y-auto flex-1 text-gray-800 font-serif leading-relaxed">
        <div className="mb-6 text-xs text-gray-500 border-b pb-2">
          {dateStr} <br /> {timeStr}, Prepared by: Al Berunee AI
        </div>

        <h1 className="text-center text-xl font-bold uppercase mb-6 underline decoration-2 underline-offset-4">
          {template.title}
        </h1>

        <div className="space-y-4">
          {template.sections.map((section) => (
            <div key={section.id} className="text-sm md:text-base">
              {/* Note: In real medical reports, headers like "Liver:" are sometimes omitted for flow, 
                  but included here based on the 'Ultrasound of Fetal condition' style in source 
                  which uses 'BPD :', etc. The general abdomen parts in source often just flow.
                  We will render plain text paragraphs unless it's a list. */}
               {report.sections[section.id].split('\n').map((line, i) => (
                  <p key={i} className="mb-1">{line}</p>
               ))}
            </div>
          ))}
        </div>

        <div className="mt-8 pt-4 border-t-2 border-gray-200">
            <h3 className="font-bold text-lg mb-2">** Comment: {report.comment}</h3>
            {report.comment.toLowerCase().includes('adv') ? null : (
              // If adv is not inside the comment string already from the findings, we might suggest it.
              // For now, assume findings include advice if needed or user adds it.
              null
            )}
        </div>
        
        <div className="mt-12 pt-8 flex justify-between items-end no-print">
            <div className="text-center">
                <div className="h-16 w-32 border-b border-gray-400 mb-2 mx-auto"></div>
                <p className="text-xs font-semibold">Sonologist Signature</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ReportPreview;
