import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { DEMO_SHIPMENTS } from '../data/courierData';

export default function TrackingWidget({
  initialValue = '',
  onTrack,
  compact = false,
  showSamples = true,
}) {
  const [trackingInput, setTrackingInput] = useState(initialValue);
  const [validationError, setValidationError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = trackingInput.trim().toUpperCase();
    if (!cleaned) {
      setValidationError('Please enter a tracking ID (e.g. MS-8849201).');
      return;
    }
    setValidationError('');
    if (onTrack) {
      onTrack(cleaned);
    } else {
      navigate(`/track?id=${encodeURIComponent(cleaned)}`);
    }
  };

  const handleSampleClick = (id) => {
    setTrackingInput(id);
    setValidationError('');
    if (onTrack) {
      onTrack(id);
    } else {
      navigate(`/track?id=${encodeURIComponent(id)}`);
    }
  };

  return (
    <div className="w-full">
      <form
        onSubmit={handleSubmit}
        className={`bg-[#FFFFFF] border-2 ${
          validationError ? 'border-[#D71920]' : 'border-[#202124]'
        } rounded-2xl p-2 shadow-[0_12px_30px_rgba(32,33,36,0.08)] flex flex-col sm:flex-row items-stretch sm:items-center gap-2 transition-colors`}
      >
        <div className="relative flex-1 flex items-center">
          <Search className="w-5 h-5 text-[#5F6368] ml-3 shrink-0" />
          <input
            type="text"
            value={trackingInput}
            onChange={(e) => {
              setTrackingInput(e.target.value);
              if (validationError) setValidationError('');
            }}
            placeholder="Enter Tracking Number (e.g. MS-8849201)"
            aria-label="Shipment tracking number"
            className={`w-full bg-transparent px-3 ${
              compact ? 'py-2.5 text-sm' : 'py-3 text-base'
            } text-[#202124] placeholder:text-[#5F6368] font-medium focus:outline-none`}
          />
        </div>
        <button
          type="submit"
          className={`inline-flex items-center justify-center gap-2 bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] font-bold rounded-xl transition-all cursor-pointer shrink-0 ${
            compact ? 'px-5 py-2.5 text-sm' : 'px-6 py-3.5 text-sm sm:text-base'
          } shadow-sm active:scale-[0.99]`}
        >
          <span>Track Shipment</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      {validationError && (
        <p className="mt-2 text-xs font-semibold text-[#D71920] pl-1">{validationError}</p>
      )}

      {showSamples && (
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold text-[#5F6368]">Try demo IDs:</span>
          {DEMO_SHIPMENTS.slice(0, 3).map((item) => (
            <button
              key={item.trackingId}
              type="button"
              onClick={() => handleSampleClick(item.trackingId)}
              className="px-2.5 py-1 rounded-lg bg-[#FFF7CC] hover:bg-[#FFD400] text-[#202124] font-bold border border-[#FFD400] transition-colors cursor-pointer"
            >
              {item.trackingId}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
