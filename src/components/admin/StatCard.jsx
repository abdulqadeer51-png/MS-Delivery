export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  accent = 'yellow',
  trend,
}) {
  const accentStyles = {
    yellow: 'bg-[#FFD400] text-[#202124]',
    red: 'bg-[#D71920] text-[#FFFFFF]',
    dark: 'bg-[#202124] text-[#FFD400]',
  };

  return (
    <div className="bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#202124] rounded-2xl p-5 shadow-xs transition-all">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#5F6368]">{title}</p>
          <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#202124] mt-1.5 tabular-nums">
            {value}
          </p>
        </div>
        {Icon && (
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 shadow-xs ${
              accentStyles[accent] || accentStyles.yellow
            }`}
          >
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>
      {(subtitle || trend) && (
        <div className="mt-3 pt-3 border-t border-[#E5E7EB] flex items-center justify-between gap-2 text-xs">
          <span className="text-[#5F6368] font-medium">{subtitle}</span>
          {trend && (
            <span className="px-2 py-0.5 rounded-md bg-[#FFF7CC] text-[#202124] font-extrabold">
              {trend}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
