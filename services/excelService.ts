import * as XLSX from 'xlsx';
import { CandidateResult } from '../types';

export const exportToExcel = (candidates: CandidateResult[], jobTitle: string) => {
  // Format data for Excel
  const rows = candidates.map(c => ({
    'Candidate Name': c.name,
    'Email': c.email,
    'Phone': c.phone,
    'Current Role': c.currentRole,
    'Total Exp (Years)': c.totalExperience,
    'Relevant Exp (Years)': c.relevantExperience,
    'Education': c.educationLevel,
    'Skills Found': c.skillsFound.join(', '),
    'Missing Skills': c.missingSkills.join(', '),
    'Languages': c.languages.join(', '),
    'Match Score (%)': c.matchScore,
    'Decision': c.decision,
    'Reasoning': c.reason
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Results");

  // Generate filename
  const dateStr = new Date().toISOString().split('T')[0];
  const safeTitle = jobTitle.replace(/[^a-z0-9]/gi, '_').toLowerCase();
  
  XLSX.writeFile(workbook, `screening_results_${safeTitle}_${dateStr}.xlsx`);
};