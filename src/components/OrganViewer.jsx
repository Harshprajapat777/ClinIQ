const organData = {
  brain: { color: '#ec4899', bgColor: '#fdf2f8', label: 'Neurological System' },
  eyes: { color: '#6366f1', bgColor: '#eef2ff', label: 'Visual System' },
  heart: { color: '#ef4444', bgColor: '#fef2f2', label: 'Cardiovascular System' },
  lungs: { color: '#f97316', bgColor: '#fff7ed', label: 'Respiratory System' },
  liver: { color: '#84cc16', bgColor: '#f7fee7', label: 'Hepatic System' },
  stomach: { color: '#eab308', bgColor: '#fefce8', label: 'Digestive System' },
  kidneys: { color: '#a855f7', bgColor: '#faf5ff', label: 'Renal System' },
  bones: { color: '#64748b', bgColor: '#f8fafc', label: 'Skeletal System' },
  skin: { color: '#f59e0b', bgColor: '#fffbeb', label: 'Integumentary System' },
  blood: { color: '#dc2626', bgColor: '#fef2f2', label: 'Hematological System' },
  legs: { color: '#0891b2', bgColor: '#ecfeff', label: 'Lower Extremities' },
  spine: { color: '#6b7280', bgColor: '#f9fafb', label: 'Spinal System' },
};

const OrganIcon = ({ partId, size = 120 }) => {
  const icons = {
    brain: (
      <svg viewBox="0 0 100 100" width={size} height={size}>
        <ellipse cx="50" cy="50" rx="35" ry="30" fill="#fce7f3" stroke="#ec4899" strokeWidth="2"/>
        <path d="M25 50 Q35 35 45 40 Q50 30 55 38 Q65 30 70 40 Q80 38 75 50" fill="none" stroke="#be185d" strokeWidth="1.5"/>
        <path d="M28 55 Q40 48 50 55 Q60 48 72 55" fill="none" stroke="#be185d" strokeWidth="1.5"/>
        <path d="M30 62 Q50 58 70 62" fill="none" stroke="#be185d" strokeWidth="1.5"/>
      </svg>
    ),
    eyes: (
      <svg viewBox="0 0 100 100" width={size} height={size}>
        <ellipse cx="35" cy="50" rx="18" ry="12" fill="white" stroke="#6366f1" strokeWidth="2"/>
        <ellipse cx="65" cy="50" rx="18" ry="12" fill="white" stroke="#6366f1" strokeWidth="2"/>
        <circle cx="35" cy="50" r="7" fill="#6366f1"/>
        <circle cx="65" cy="50" r="7" fill="#6366f1"/>
        <circle cx="35" cy="50" r="3" fill="#1e1b4b"/>
        <circle cx="65" cy="50" r="3" fill="#1e1b4b"/>
        <circle cx="33" cy="48" r="1.5" fill="white"/>
        <circle cx="63" cy="48" r="1.5" fill="white"/>
      </svg>
    ),
    heart: (
      <svg viewBox="0 0 100 100" width={size} height={size}>
        <path d="M50 85 C20 60 10 40 25 25 C40 10 50 25 50 25 C50 25 60 10 75 25 C90 40 80 60 50 85" fill="#fecaca" stroke="#ef4444" strokeWidth="2"/>
        <path d="M40 35 L40 50 M48 40 L48 48 M52 40 L52 48 M60 35 L60 50" stroke="#fca5a5" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    lungs: (
      <svg viewBox="0 0 100 100" width={size} height={size}>
        <path d="M50 15 L50 50" stroke="#666" strokeWidth="3"/>
        <path d="M50 25 L35 35 M50 25 L65 35" stroke="#666" strokeWidth="2"/>
        <path d="M18 35 Q10 50 18 70 Q30 85 40 80 Q48 78 48 50 Q48 30 35 30 Q25 30 18 35" fill="#fed7aa" stroke="#f97316" strokeWidth="2"/>
        <path d="M82 35 Q90 50 82 70 Q70 85 60 80 Q52 78 52 50 Q52 30 65 30 Q75 30 82 35" fill="#fed7aa" stroke="#f97316" strokeWidth="2"/>
      </svg>
    ),
    liver: (
      <svg viewBox="0 0 100 100" width={size} height={size}>
        <path d="M15 40 Q30 25 55 30 Q85 35 90 55 Q92 75 70 85 Q45 92 25 80 Q8 68 15 40" fill="#d9f99d" stroke="#84cc16" strokeWidth="2"/>
        <path d="M35 50 Q55 45 75 55" stroke="#65a30d" strokeWidth="1.5" opacity="0.5"/>
        <ellipse cx="50" cy="60" rx="12" ry="8" fill="#a3e635" opacity="0.4"/>
      </svg>
    ),
    stomach: (
      <svg viewBox="0 0 100 100" width={size} height={size}>
        <path d="M40 20 L40 35 Q25 45 20 60 Q15 80 40 90 Q70 95 80 75 Q88 55 80 40 Q75 30 65 30 L65 20" fill="#fef08a" stroke="#eab308" strokeWidth="2"/>
        <path d="M30 55 Q50 60 70 52" stroke="#ca8a04" strokeWidth="1.5" opacity="0.5"/>
        <path d="M32 70 Q50 75 68 68" stroke="#ca8a04" strokeWidth="1.5" opacity="0.5"/>
      </svg>
    ),
    kidneys: (
      <svg viewBox="0 0 100 100" width={size} height={size}>
        <path d="M25 30 Q12 45 15 60 Q20 80 35 85 Q50 88 52 70 Q55 52 48 42 Q40 32 43 25 Q35 20 25 30" fill="#e9d5ff" stroke="#a855f7" strokeWidth="2"/>
        <path d="M75 30 Q88 45 85 60 Q80 80 65 85 Q50 88 48 70 Q45 52 52 42 Q60 32 57 25 Q65 20 75 30" fill="#e9d5ff" stroke="#a855f7" strokeWidth="2"/>
        <ellipse cx="32" cy="58" rx="5" ry="8" fill="#c084fc" opacity="0.4"/>
        <ellipse cx="68" cy="58" rx="5" ry="8" fill="#c084fc" opacity="0.4"/>
      </svg>
    ),
    bones: (
      <svg viewBox="0 0 100 100" width={size} height={size}>
        <rect x="42" y="20" width="16" height="60" rx="3" fill="#f1f5f9" stroke="#64748b" strokeWidth="2"/>
        <circle cx="42" cy="23" r="8" fill="#f1f5f9" stroke="#64748b" strokeWidth="2"/>
        <circle cx="58" cy="23" r="8" fill="#f1f5f9" stroke="#64748b" strokeWidth="2"/>
        <circle cx="42" cy="77" r="8" fill="#f1f5f9" stroke="#64748b" strokeWidth="2"/>
        <circle cx="58" cy="77" r="8" fill="#f1f5f9" stroke="#64748b" strokeWidth="2"/>
      </svg>
    ),
    skin: (
      <svg viewBox="0 0 100 100" width={size} height={size}>
        <rect x="15" y="20" width="70" height="60" rx="12" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2"/>
        <path d="M25 35 L25 70 M40 30 L40 65 M55 35 L55 70 M70 30 L70 65" stroke="#fcd34d" strokeWidth="1" opacity="0.5"/>
        <circle cx="35" cy="45" r="2" fill="#d97706" opacity="0.3"/>
        <circle cx="65" cy="55" r="2" fill="#d97706" opacity="0.3"/>
      </svg>
    ),
    blood: (
      <svg viewBox="0 0 100 100" width={size} height={size}>
        <path d="M50 15 Q70 45 70 60 Q70 85 50 90 Q30 85 30 60 Q30 45 50 15" fill="#fecaca" stroke="#dc2626" strokeWidth="2"/>
        <ellipse cx="50" cy="65" rx="12" ry="15" fill="#ef4444" opacity="0.3"/>
        <circle cx="42" cy="55" r="5" fill="#fee2e2" opacity="0.7"/>
        <circle cx="56" cy="70" r="4" fill="#fee2e2" opacity="0.7"/>
      </svg>
    ),
    legs: (
      <svg viewBox="0 0 100 100" width={size} height={size}>
        <path d="M35 15 L32 50 L28 80 L22 92 L35 95 L42 82 L38 50 L42 15 Z" fill="#cffafe" stroke="#0891b2" strokeWidth="2"/>
        <path d="M65 15 L68 50 L72 80 L78 92 L65 95 L58 82 L62 50 L58 15 Z" fill="#cffafe" stroke="#0891b2" strokeWidth="2"/>
        <circle cx="36" cy="35" r="5" fill="#22d3ee" opacity="0.3"/>
        <circle cx="64" cy="35" r="5" fill="#22d3ee" opacity="0.3"/>
      </svg>
    ),
    spine: (
      <svg viewBox="0 0 100 100" width={size} height={size}>
        {[15, 30, 45, 60, 75].map((y, i) => (
          <g key={i}>
            <rect x="42" y={y} width="16" height="12" rx="3" fill="#f1f5f9" stroke="#6b7280" strokeWidth="1.5"/>
            <ellipse cx="50" cy={y + 6} rx="4" ry="3" fill="#9ca3af" opacity="0.4"/>
          </g>
        ))}
        <line x1="50" y1="10" x2="50" y2="92" stroke="#9ca3af" strokeWidth="1.5" strokeDasharray="3"/>
      </svg>
    ),
  };

  return icons[partId] || (
    <div className="w-[120px] h-[120px] bg-slate-100 rounded-full flex items-center justify-center">
      <span className="text-5xl">🔬</span>
    </div>
  );
};

const OrganViewer = ({ selectedPart, analysisResults }) => {
  const partData = analysisResults?.affectedParts?.find(p => p.id === selectedPart);
  const organ = organData[selectedPart];

  if (!selectedPart) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 text-center">
        <div className="w-20 h-20 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
          <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </div>
        <p className="text-sm font-medium text-slate-400">Select a body part</p>
        <p className="text-xs text-slate-300 mt-1">to view organ details</p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-100">
        <h3 className="text-sm font-semibold text-slate-800 capitalize">{selectedPart}</h3>
        <p className="text-xs text-slate-500">{organ?.label || 'Body System'}</p>
      </div>

      {/* Organ Display */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div
          className="p-6 rounded-3xl transition-all duration-300"
          style={{ backgroundColor: organ?.bgColor || '#f8fafc' }}
        >
          <OrganIcon partId={selectedPart} size={140} />
        </div>
      </div>

      {/* Status Footer */}
      <div className="px-5 py-4 border-t border-slate-100">
        {partData ? (
          <div className="flex items-center gap-2">
            <span className={`
              w-2.5 h-2.5 rounded-full
              ${partData.severity === 'critical' ? 'bg-red-500' : ''}
              ${partData.severity === 'warning' ? 'bg-amber-500' : ''}
              ${partData.severity === 'mild' ? 'bg-orange-500' : ''}
            `}></span>
            <span className={`
              text-sm font-medium capitalize
              ${partData.severity === 'critical' ? 'text-red-600' : ''}
              ${partData.severity === 'warning' ? 'text-amber-600' : ''}
              ${partData.severity === 'mild' ? 'text-orange-600' : ''}
            `}>
              {partData.severity} Condition
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            <span className="text-sm font-medium text-emerald-600">Normal</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrganViewer;
