import { ScanType, TemplateData, PathologicalFinding, ReportState } from './types';
import { TEMPLATES } from './data';

// Determine scan type based on input string
export const detectScanType = (input: string): ScanType | null => {
  const lowerInput = input.toLowerCase();
  
  if (lowerInput.includes('pregnancy') || lowerInput.includes('fetus') || lowerInput.includes('crl') || lowerInput.includes('bpd') || lowerInput.includes('msd') || lowerInput.includes('weeks')) {
    if (lowerInput.includes('early') || lowerInput.includes('sac') || lowerInput.includes('crl')) return ScanType.PREGNANCY_EARLY;
    return ScanType.PREGNANCY_LATE;
  }
  if (lowerInput.includes('whole abdomen') || lowerInput.includes('liver') || lowerInput.includes('gb') || lowerInput.includes('gall bladder') || lowerInput.includes('pancreas')) return ScanType.WHOLE_ABDOMEN;
  if (lowerInput.includes('kub') || lowerInput.includes('kidney') || lowerInput.includes('ureter')) return ScanType.KUB;
  if (lowerInput.includes('breast') || lowerInput.includes('mammo')) return ScanType.BREAST;
  if (lowerInput.includes('thyroid') || lowerInput.includes('goiter')) return ScanType.THYROID;
  if (lowerInput.includes('scrotum') || lowerInput.includes('testis')) return ScanType.SCROTAL;
  if (lowerInput.includes('thigh') || lowerInput.includes('knee')) return ScanType.SOFT_TISSUE;
  if (lowerInput.includes('neck')) return ScanType.NECK;

  return null;
};

// Generate the initial report state based on template and input
export const generateReport = (templateId: ScanType, userInput: string): ReportState => {
  const template = TEMPLATES.find(t => t.id === templateId);
  if (!template) {
    return { scanType: null, sections: {}, comment: '', measurements: {} };
  }

  const sections: Record<string, string> = {};
  const lowerInput = userInput.toLowerCase();
  let comment = "Normal sonographic finding.";
  let hasAbnormality = false;

  // 1. Initialize with default text
  template.sections.forEach(section => {
    sections[section.id] = section.defaultText;
  });

  // 2. Check for findings and replacements
  // Sort findings by priority (not implemented in type yet, but implicit order helps)
  template.findings.forEach(finding => {
    const isMatch = finding.keywords.some(kw => lowerInput.includes(kw));
    if (isMatch) {
      sections[finding.sectionId] = finding.text;
      
      // Update comment - Logic: If it's the first abnormality, replace "Normal".
      // If multiple, append or prioritize. Simple version: Replace.
      if (!hasAbnormality) {
        comment = finding.comment;
        hasAbnormality = true;
      } else {
        // Append if multiple findings
        comment += ` ${finding.comment}`;
      }
    }
  });

  // 3. Extract measurements (simple regex for basic extraction)
  // Logic: Look for "CRL 15mm" or "BPD: 20"
  const measurements: Record<string, string> = {};
  
  // Example regexes for common metrics
  const msdMatch = lowerInput.match(/msd\s*[-:]?\s*(\d+(\.\d+)?)/);
  if (msdMatch && sections['uterus']) {
     // Inject into text if placeholder exists, or just replace number if pattern exists in the finding text
     // For now, simpler: we just update the specific text if it was a finding match
     // Or we dynamically replace numbers in the text.
     
     // Dynamic replacement strategy:
     // If the current section text contains "MSD-" or "MSD", replace the number.
     sections['uterus'] = sections['uterus'].replace(/MSD-\s*\d+(\.\d+)?/i, `MSD- ${msdMatch[1]}`);
  }

  const crlMatch = lowerInput.match(/crl\s*[-:]?\s*(\d+(\.\d+)?)/);
  if (crlMatch && sections['uterus']) {
    sections['uterus'] = sections['uterus'].replace(/CRL-\s*\d+(\.\d+)?/i, `CRL- ${crlMatch[1]}`);
  }

  // Handle Weeks logic (Pregnancy)
  const weeksMatch = lowerInput.match(/(\d+)\s*weeks/);
  if (weeksMatch && hasAbnormality) {
     comment = comment.replace(/\d+\s*[±+-]\s*\d*\s*weeks/i, `${weeksMatch[1]} ± 1 weeks`);
     comment = comment.replace(/^0\d/, weeksMatch[1]); // Replace leading 05 with actual if generic
  }

  return {
    scanType: templateId,
    sections,
    comment,
    measurements
  };
};
