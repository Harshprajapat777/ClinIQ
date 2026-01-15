const IssueSummary = ({ selectedPart, analysisResults }) => {
  const partData = analysisResults?.affectedParts?.find(p => p.id === selectedPart);

  // No analysis yet
  if (!analysisResults) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center">
        <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <p className="text-sm font-medium text-slate-400">No Report Uploaded</p>
        <p className="text-xs text-slate-300 mt-1">Upload a patient report to see analysis</p>
      </div>
    );
  }

  // Analysis done, but no part selected - show overview
  if (!selectedPart) {
    return (
      <div className="h-full flex flex-col">
        <div className="px-5 py-4 border-b border-slate-100 bg-slate-50">
          <h3 className="text-sm font-semibold text-slate-800">Analysis Overview</h3>
          <p className="text-xs text-slate-500 mt-0.5">Patient report summary</p>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* Patient Info */}
          <div className="bg-blue-50 rounded-xl p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">{analysisResults.patientInfo?.name || 'Patient'}</p>
                <p className="text-xs text-slate-500">{analysisResults.patientInfo?.age || 'Age N/A'}</p>
              </div>
            </div>
            <div className="text-xs text-slate-500">
              Report Date: {analysisResults.patientInfo?.date || 'N/A'}
            </div>
          </div>

          {/* Issues List */}
          {analysisResults.affectedParts?.length > 0 ? (
            <div>
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Issues Detected</h4>
              <div className="space-y-2">
                {analysisResults.affectedParts.map((part) => (
                  <div
                    key={part.id}
                    className={`
                      p-3 rounded-xl border-l-4
                      ${part.severity === 'critical' ? 'bg-red-50 border-red-500' : ''}
                      ${part.severity === 'warning' ? 'bg-amber-50 border-amber-500' : ''}
                      ${part.severity === 'mild' ? 'bg-orange-50 border-orange-500' : ''}
                    `}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-800 capitalize">{part.id}</span>
                      <span className={`
                        text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full
                        ${part.severity === 'critical' ? 'bg-red-100 text-red-700' : ''}
                        ${part.severity === 'warning' ? 'bg-amber-100 text-amber-700' : ''}
                        ${part.severity === 'mild' ? 'bg-orange-100 text-orange-700' : ''}
                      `}>
                        {part.severity}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">{part.shortSummary}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-emerald-50 rounded-xl p-4 text-center">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-sm font-medium text-emerald-700">All Systems Normal</p>
              <p className="text-xs text-emerald-600 mt-1">No abnormalities detected</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Part selected but no issues
  if (!partData) {
    return (
      <div className="h-full flex flex-col">
        <div className="px-5 py-4 border-b border-slate-100 bg-slate-50">
          <h3 className="text-sm font-semibold text-slate-800 capitalize">{selectedPart} Analysis</h3>
          <p className="text-xs text-slate-500 mt-0.5">Detailed examination results</p>
        </div>

        <div className="flex-1 flex items-center justify-center p-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-sm font-semibold text-emerald-700">Normal</p>
            <p className="text-xs text-slate-500 mt-1">No abnormalities detected in {selectedPart}</p>
          </div>
        </div>
      </div>
    );
  }

  // Part selected with issues
  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className={`
        px-5 py-4 border-b
        ${partData.severity === 'critical' ? 'bg-red-50 border-red-100' : ''}
        ${partData.severity === 'warning' ? 'bg-amber-50 border-amber-100' : ''}
        ${partData.severity === 'mild' ? 'bg-orange-50 border-orange-100' : ''}
      `}>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-800 capitalize">{selectedPart} Analysis</h3>
            <p className="text-xs text-slate-500 mt-0.5">Detailed examination results</p>
          </div>
          <span className={`
            text-[10px] font-bold uppercase px-2.5 py-1 rounded-full
            ${partData.severity === 'critical' ? 'bg-red-500 text-white' : ''}
            ${partData.severity === 'warning' ? 'bg-amber-500 text-white' : ''}
            ${partData.severity === 'mild' ? 'bg-orange-500 text-white' : ''}
          `}>
            {partData.severity}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {/* Summary */}
        <div className="bg-slate-50 rounded-xl p-4">
          <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Summary</h4>
          <p className="text-sm text-slate-700 leading-relaxed">{partData.summary}</p>
        </div>

        {/* Findings */}
        {partData.findings?.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Key Findings</h4>
            <ul className="space-y-2">
              {partData.findings.map((finding, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-2 flex-shrink-0"></span>
                  <span>{finding}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Test Values */}
        {partData.values?.length > 0 && (
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Test Values</h4>
            </div>
            <div className="divide-y divide-slate-100">
              {partData.values.map((value, idx) => (
                <div key={idx} className="px-4 py-3 flex items-center justify-between">
                  <span className="text-sm text-slate-600">{value.name}</span>
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-semibold ${value.abnormal ? 'text-red-600' : 'text-emerald-600'}`}>
                      {value.value} {value.unit}
                    </span>
                    {value.abnormal && (
                      <span className="text-[10px] text-red-500 bg-red-50 px-1.5 py-0.5 rounded">
                        Ref: {value.range}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recommendations */}
        {partData.recommendations?.length > 0 && (
          <div className="bg-blue-50 rounded-xl p-4">
            <h4 className="text-xs font-semibold text-blue-700 uppercase tracking-wide mb-3">Recommendations</h4>
            <ul className="space-y-2">
              {partData.recommendations.map((rec, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-blue-800">
                  <svg className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default IssueSummary;
