import { useState, useRef } from 'react';

const FileUpload = ({ onFileUpload, isAnalyzing }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) processFile(file);
  };

  const processFile = (file) => {
    const validTypes = ['application/pdf', 'text/csv', 'application/vnd.ms-excel', 'image/png', 'image/jpeg'];
    if (validTypes.includes(file.type) || file.name.endsWith('.csv')) {
      setUploadedFile(file);
      onFileUpload(file);
    } else {
      alert('Please upload a PDF, CSV, or image file');
    }
  };

  const handleClick = () => {
    if (!isAnalyzing) fileInputRef.current?.click();
  };

  const clearFile = (e) => {
    e.stopPropagation();
    setUploadedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          relative p-6 sm:p-8 cursor-pointer transition-all duration-200
          ${isDragging ? 'bg-blue-50' : 'bg-white hover:bg-slate-50'}
          ${isAnalyzing ? 'pointer-events-none' : ''}
        `}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.csv,.png,.jpg,.jpeg"
          onChange={handleFileSelect}
          className="hidden"
        />

        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
          {/* Icon */}
          <div className={`
            w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-300
            ${isAnalyzing ? 'bg-blue-100' : isDragging ? 'bg-blue-100' : uploadedFile ? 'bg-emerald-100' : 'bg-slate-100'}
          `}>
            {isAnalyzing ? (
              <div className="w-8 h-8 border-3 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            ) : uploadedFile ? (
              <svg className="w-8 h-8 sm:w-10 sm:h-10 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-8 h-8 sm:w-10 sm:h-10 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            )}
          </div>

          {/* Text */}
          <div className="flex-1 text-center sm:text-left">
            {isAnalyzing ? (
              <>
                <h3 className="text-base sm:text-lg font-semibold text-slate-800">Analyzing Report...</h3>
                <p className="text-sm text-slate-500 mt-1">AI is processing the patient data</p>
              </>
            ) : uploadedFile ? (
              <>
                <h3 className="text-base sm:text-lg font-semibold text-slate-800">{uploadedFile.name}</h3>
                <p className="text-sm text-slate-500 mt-1">
                  {(uploadedFile.size / 1024).toFixed(1)} KB - Ready for analysis
                </p>
              </>
            ) : (
              <>
                <h3 className="text-base sm:text-lg font-semibold text-slate-800">
                  {isDragging ? 'Drop file here' : 'Upload Patient Report'}
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Drag & drop or click to browse - PDF, CSV, or Images
                </p>
              </>
            )}
          </div>

          {/* Action */}
          <div className="flex-shrink-0">
            {uploadedFile && !isAnalyzing ? (
              <button
                onClick={clearFile}
                className="px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
              >
                Remove
              </button>
            ) : !isAnalyzing ? (
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 bg-slate-100 rounded-md text-xs font-medium text-slate-600">PDF</span>
                <span className="px-2.5 py-1 bg-slate-100 rounded-md text-xs font-medium text-slate-600">CSV</span>
                <span className="px-2.5 py-1 bg-slate-100 rounded-md text-xs font-medium text-slate-600">IMG</span>
              </div>
            ) : null}
          </div>
        </div>

        {/* Progress bar for analyzing */}
        {isAnalyzing && (
          <div className="mt-4 h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full animate-progress"></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileUpload;
