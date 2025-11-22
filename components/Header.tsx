import React from 'react';
import { Sparkles, FileText } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex items-center space-x-3">
        <div className="bg-indigo-600 p-2 rounded-lg">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">HR ScreenAI</h1>
          <p className="text-sm text-slate-500">Intelligent, automated CV screening & analysis</p>
        </div>
      </div>
    </header>
  );
};

export default Header;