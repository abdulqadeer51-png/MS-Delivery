import { AlertTriangle, Loader2, PackageSearch, RotateCcw } from 'lucide-react';

export function LoadingState({
  title = 'Fetching live shipment telemetry...',
  subtitle = 'Connecting to MS Delivery regional sortation hubs.',
}) {
  return (
    <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-8 sm:p-12 text-center shadow-sm">
      <div className="mx-auto w-14 h-14 rounded-2xl bg-[#FFD400] text-[#202124] flex items-center justify-center mb-4">
        <Loader2 className="w-7 h-7 animate-spin" />
      </div>
      <h3 className="font-display text-lg font-bold text-[#202124]">{title}</h3>
      <p className="text-sm text-[#5F6368] mt-1.5 max-w-md mx-auto">{subtitle}</p>
      <div className="mt-6 max-w-md mx-auto space-y-2.5">
        <div className="h-3 bg-[#F7F7F7] rounded-full overflow-hidden">
          <div className="h-full w-2/3 bg-[#FFD400] rounded-full animate-pulse" />
        </div>
        <div className="h-3 bg-[#F7F7F7] rounded-full w-1/2 mx-auto animate-pulse" />
      </div>
    </div>
  );
}

export function EmptyState({
  icon: CustomIcon = PackageSearch,
  title = 'Ready to track your parcel',
  subtitle = 'Enter your MS Delivery airway bill number above (for example, MS-8849201) to view real-time transit milestones.',
  action,
}) {
  return (
    <div className="bg-[#FFFFFF] border-2 border-dashed border-[#E5E7EB] rounded-2xl p-8 sm:p-12 text-center">
      <div className="mx-auto w-14 h-14 rounded-2xl bg-[#FFF7CC] border border-[#FFD400] text-[#202124] flex items-center justify-center mb-4">
        <CustomIcon className="w-7 h-7" />
      </div>
      <h3 className="font-display text-lg font-bold text-[#202124]">{title}</h3>
      <p className="text-sm text-[#5F6368] mt-1.5 max-w-md mx-auto leading-relaxed">
        {subtitle}
      </p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ErrorState({
  title = 'Shipment Not Found',
  subtitle = 'We could not locate a consignment matching that tracking number. Please verify the airway bill ID and try again.',
  onRetry,
  retryLabel = 'Try Another Number',
}) {
  return (
    <div className="bg-[#FFFFFF] border border-[#D71920]/30 rounded-2xl p-8 sm:p-10 text-center shadow-sm">
      <div className="mx-auto w-14 h-14 rounded-2xl bg-[#FDECEC] text-[#D71920] flex items-center justify-center mb-4">
        <AlertTriangle className="w-7 h-7" />
      </div>
      <h3 className="font-display text-lg font-bold text-[#202124]">{title}</h3>
      <p className="text-sm text-[#5F6368] mt-1.5 max-w-md mx-auto leading-relaxed">
        {subtitle}
      </p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] text-sm font-semibold transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          {retryLabel}
        </button>
      )}
    </div>
  );
}
