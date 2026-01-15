import { useState } from 'react';
import FileUpload from './FileUpload';
import BodyPartsGrid from './BodyPartsGrid';
import OrganViewer from './OrganViewer';
import IssueSummary from './IssueSummary';
import { analyzePatientReport } from '../utils/mockAnalysis';

const Dashboard = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState(null);
  const [selectedPart, setSelectedPart] = useState(null);

  const handleFileUpload = async (file) => {
    setIsAnalyzing(true);
    setAnalysisResults(null);
    setSelectedPart(null);

    await new Promise(resolve => setTimeout(resolve, 2500));

    const results = analyzePatientReport(file);
    setAnalysisResults(results);
    setIsAnalyzing(false);

    if (results.affectedParts?.length > 0) {
      setSelectedPart(results.affectedParts[0].id);
    }
  };

  const handleSelectPart = (partId) => {
    setSelectedPart(partId === selectedPart ? null : partId);
  };

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/30">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <div>
                <h1 className="text-lg font-bold text-slate-900 leading-tight">ClinIQ</h1>
                <p className="text-[11px] text-slate-500 leading-tight">AI Medical Analysis</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
              <div className="w-8 h-8 bg-gradient-to-br from-slate-700 to-slate-800 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                DR
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Upload Section */}
        <section className="mb-6">
          <FileUpload onFileUpload={handleFileUpload} isAnalyzing={isAnalyzing} />
        </section>

        {/* Stats Row - Only show after analysis */}
        {analysisResults && (
          <section className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
            <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Total Issues</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{analysisResults.affectedParts?.length || 0}</p>
                </div>
                <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 border border-red-200 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-red-600 uppercase tracking-wide">Critical</p>
                  <p className="text-2xl font-bold text-red-600 mt-1">
                    {analysisResults.affectedParts?.filter(p => p.severity === 'critical').length || 0}
                  </p>
                </div>
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 border border-amber-200 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-amber-600 uppercase tracking-wide">Warning</p>
                  <p className="text-2xl font-bold text-amber-600 mt-1">
                    {analysisResults.affectedParts?.filter(p => p.severity === 'warning').length || 0}
                  </p>
                </div>
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 border border-emerald-200 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-emerald-600 uppercase tracking-wide">Normal</p>
                  <p className="text-2xl font-bold text-emerald-600 mt-1">
                    {12 - (analysisResults.affectedParts?.length || 0)}
                  </p>
                </div>
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Main Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left - Body Parts */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100 bg-slate-50">
                <h2 className="text-sm font-semibold text-slate-800">Body Systems</h2>
                <p className="text-xs text-slate-500 mt-0.5">Select an organ to view details</p>
              </div>
              <div className="p-4">
                <BodyPartsGrid
                  analysisResults={analysisResults}
                  selectedPart={selectedPart}
                  onSelectPart={handleSelectPart}
                />
              </div>
            </div>
          </div>

          {/* Right - Analysis Panel */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden h-full">
              <div className="grid grid-cols-1 md:grid-cols-5 h-full min-h-[500px]">
                {/* Organ Viewer */}
                <div className="md:col-span-2 border-b md:border-b-0 md:border-r border-slate-100 bg-gradient-to-br from-slate-50 to-white">
                  <OrganViewer
                    selectedPart={selectedPart}
                    analysisResults={analysisResults}
                  />
                </div>

                {/* Issue Summary */}
                <div className="md:col-span-3">
                  <IssueSummary
                    selectedPart={selectedPart}
                    analysisResults={analysisResults}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
