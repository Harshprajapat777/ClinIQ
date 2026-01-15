const bodyParts = [
  { id: 'brain', name: 'Brain', icon: '🧠' },
  { id: 'eyes', name: 'Eyes', icon: '👁️' },
  { id: 'heart', name: 'Heart', icon: '❤️' },
  { id: 'lungs', name: 'Lungs', icon: '🫁' },
  { id: 'liver', name: 'Liver', icon: '🫀' },
  { id: 'stomach', name: 'Stomach', icon: '🟤' },
  { id: 'kidneys', name: 'Kidneys', icon: '🫘' },
  { id: 'bones', name: 'Bones', icon: '🦴' },
  { id: 'skin', name: 'Skin', icon: '🖐️' },
  { id: 'blood', name: 'Blood', icon: '🩸' },
  { id: 'legs', name: 'Legs', icon: '🦵' },
  { id: 'spine', name: 'Spine', icon: '🔗' },
];

const BodyPartsGrid = ({ analysisResults, selectedPart, onSelectPart }) => {
  const getPartStatus = (partId) => {
    if (!analysisResults?.affectedParts) return { isAffected: false, severity: null };
    const affected = analysisResults.affectedParts.find(p => p.id === partId);
    return { isAffected: !!affected, severity: affected?.severity || null };
  };

  const getSeverityStyles = (severity, isSelected) => {
    const base = isSelected ? 'ring-2 ring-offset-2' : '';

    switch (severity) {
      case 'critical':
        return `bg-red-50 border-red-300 text-red-700 ${base} ${isSelected ? 'ring-red-400' : 'hover:bg-red-100'}`;
      case 'warning':
        return `bg-amber-50 border-amber-300 text-amber-700 ${base} ${isSelected ? 'ring-amber-400' : 'hover:bg-amber-100'}`;
      case 'mild':
        return `bg-orange-50 border-orange-300 text-orange-700 ${base} ${isSelected ? 'ring-orange-400' : 'hover:bg-orange-100'}`;
      default:
        return `bg-slate-50 border-slate-200 text-slate-600 ${base} ${isSelected ? 'ring-blue-400' : 'hover:bg-slate-100'}`;
    }
  };

  const getSeverityBadge = (severity) => {
    if (!severity) return null;
    const config = {
      critical: { bg: 'bg-red-500', text: 'C' },
      warning: { bg: 'bg-amber-500', text: 'W' },
      mild: { bg: 'bg-orange-500', text: 'M' },
    };
    const c = config[severity];
    if (!c) return null;
    return (
      <span className={`absolute -top-1 -right-1 w-5 h-5 ${c.bg} text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm`}>
        {c.text}
      </span>
    );
  };

  return (
    <div className="space-y-4">
      {/* Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
        {bodyParts.map((part) => {
          const { isAffected, severity } = getPartStatus(part.id);
          const isSelected = selectedPart === part.id;

          return (
            <button
              key={part.id}
              onClick={() => onSelectPart(part.id)}
              className={`
                relative p-3 rounded-xl border-2 transition-all duration-200
                flex flex-col items-center justify-center gap-1.5
                ${getSeverityStyles(isAffected ? severity : null, isSelected)}
                ${isAffected ? 'shadow-sm' : ''}
              `}
            >
              {getSeverityBadge(isAffected ? severity : null)}
              <span className={`text-2xl ${!isAffected ? 'opacity-40 grayscale' : ''}`}>
                {part.icon}
              </span>
              <span className="text-xs font-medium truncate w-full text-center">
                {part.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Legend */}
      {analysisResults && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-3 border-t border-slate-100">
          <span className="text-xs text-slate-400 font-medium">Status:</span>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-red-500 rounded-full"></span>
            <span className="text-xs text-slate-500">Critical</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-amber-500 rounded-full"></span>
            <span className="text-xs text-slate-500">Warning</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-orange-500 rounded-full"></span>
            <span className="text-xs text-slate-500">Mild</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-slate-300 rounded-full"></span>
            <span className="text-xs text-slate-500">Normal</span>
          </div>
        </div>
      )}
    </div>
  );
};

export { bodyParts };
export default BodyPartsGrid;
