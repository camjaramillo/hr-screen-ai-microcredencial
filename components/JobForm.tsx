import React from 'react';
import { JobRequirements } from '../types';
import { Briefcase } from 'lucide-react';

interface JobFormProps {
  reqs: JobRequirements;
  setReqs: React.Dispatch<React.SetStateAction<JobRequirements>>;
  disabled?: boolean;
}

const JobForm: React.FC<JobFormProps> = ({ reqs, setReqs, disabled }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setReqs(prev => ({
      ...prev,
      [name]: name === 'minExperience' ? Number(value) : value
    }));
  };

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center space-x-2 mb-2">
        <h2 className="text-lg font-semibold text-slate-800">2. Job Requirements</h2>
        <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full font-medium">Define the benchmark</span>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-5">
        
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Job Title</label>
          <div className="relative">
            <Briefcase className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              name="title"
              value={reqs.title}
              onChange={handleChange}
              placeholder="e.g., Senior Frontend Engineer"
              className="pl-9 w-full rounded-lg border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 shadow-sm text-sm py-2 px-3 border"
              disabled={disabled}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Required Skills (CSV)</label>
            <textarea
              name="requiredSkills"
              value={reqs.requiredSkills}
              onChange={handleChange}
              rows={3}
              placeholder="React, TypeScript, Node.js, AWS..."
              className="w-full rounded-lg border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 shadow-sm text-sm p-3 border resize-none"
              disabled={disabled}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nice-to-Have Skills (CSV)</label>
            <textarea
              name="niceToHaveSkills"
              value={reqs.niceToHaveSkills}
              onChange={handleChange}
              rows={3}
              placeholder="GraphQL, Docker, CI/CD..."
              className="w-full rounded-lg border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 shadow-sm text-sm p-3 border resize-none"
              disabled={disabled}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Min Experience (Years)</label>
            <input
              type="number"
              name="minExperience"
              value={reqs.minExperience}
              onChange={handleChange}
              min={0}
              className="w-full rounded-lg border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 shadow-sm text-sm py-2 px-3 border"
              disabled={disabled}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Min Education</label>
            <select
              name="minEducation"
              value={reqs.minEducation}
              onChange={handleChange}
              className="w-full rounded-lg border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 shadow-sm text-sm py-2 px-3 border"
              disabled={disabled}
            >
              <option value="High School">High School</option>
              <option value="Associate Degree">Associate Degree</option>
              <option value="Bachelor Degree">Bachelor Degree</option>
              <option value="Master Degree">Master Degree</option>
              <option value="PhD">PhD</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Language (Required)</label>
            <input
              type="text"
              name="language"
              value={reqs.language}
              onChange={handleChange}
              placeholder="e.g., English C1"
              className="w-full rounded-lg border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 shadow-sm text-sm py-2 px-3 border"
              disabled={disabled}
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default JobForm;