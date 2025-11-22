import React, { useCallback } from 'react';
import { UploadCloud, File as FileIcon, X } from 'lucide-react';

interface FileUploadProps {
  files: File[];
  setFiles: (files: File[]) => void;
  disabled?: boolean;
}

const FileUpload: React.FC<FileUploadProps> = ({ files, setFiles, disabled }) => {
  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (disabled) return;
    
    const droppedFiles = Array.from(e.dataTransfer.files).filter((f: File) => f.type === 'application/pdf');
    if (droppedFiles.length > 0) {
      setFiles([...files, ...droppedFiles]);
    }
  }, [files, setFiles, disabled]);

  const onFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && !disabled) {
      const selectedFiles = Array.from(e.target.files).filter((f: File) => f.type === 'application/pdf');
      setFiles([...files, ...selectedFiles]);
    }
  };

  const removeFile = (index: number) => {
    if (disabled) return;
    const newFiles = [...files];
    newFiles.splice(index, 1);
    setFiles(newFiles);
  };

  return (
    <div className="w-full space-y-4">
      <h2 className="text-lg font-semibold text-slate-800">1. Upload Candidates</h2>
      
      <div 
        onDrop={onDrop}
        onDragOver={(e) => e.preventDefault()}
        className={`
          border-2 border-dashed rounded-xl p-8 text-center transition-colors cursor-pointer
          ${disabled ? 'bg-slate-50 border-slate-200 cursor-not-allowed' : 'border-indigo-200 hover:border-indigo-400 hover:bg-indigo-50/30'}
        `}
      >
        <label className="cursor-pointer block">
          <input 
            type="file" 
            multiple 
            accept=".pdf" 
            className="hidden" 
            onChange={onFileSelect} 
            disabled={disabled}
          />
          <div className="flex flex-col items-center justify-center space-y-3">
            <div className="bg-indigo-100 p-3 rounded-full">
              <UploadCloud className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <p className="text-slate-900 font-medium">Click to upload or drag and drop</p>
              <p className="text-slate-500 text-sm mt-1">PDF files only (Batch processing supported)</p>
            </div>
          </div>
        </label>
      </div>

      {files.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-40 overflow-y-auto p-2 border border-slate-100 rounded-lg bg-white shadow-sm">
          {files.map((file, idx) => (
            <div key={idx} className="flex items-center justify-between p-2 bg-slate-50 rounded border border-slate-200 text-sm">
              <div className="flex items-center truncate">
                <FileIcon className="w-4 h-4 text-slate-400 mr-2 flex-shrink-0" />
                <span className="truncate text-slate-700">{file.name}</span>
              </div>
              <button 
                onClick={() => removeFile(idx)}
                className="text-slate-400 hover:text-red-500 p-1 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
      
      {files.length > 0 && (
        <p className="text-sm text-right text-slate-500">{files.length} files selected</p>
      )}
    </div>
  );
};

export default FileUpload;