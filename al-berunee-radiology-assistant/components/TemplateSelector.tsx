import React from 'react';
import { ScanType } from '../types';

interface TemplateSelectorProps {
  selected: ScanType | null;
  onChange: (type: ScanType) => void;
}

const TemplateSelector: React.FC<TemplateSelectorProps> = ({ selected, onChange }) => {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">Select Scan Type</label>
      <select
        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
        value={selected || ''}
        onChange={(e) => onChange(e.target.value as ScanType)}
      >
        <option value="" disabled>-- Select Template --</option>
        {Object.values(ScanType).map((type) => (
          <option key={type} value={type}>{type}</option>
        ))}
      </select>
    </div>
  );
};

export default TemplateSelector;
