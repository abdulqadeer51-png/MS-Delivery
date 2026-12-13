import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { PackagePlus, Search } from 'lucide-react';
import TrackingTimeline from '../components/TrackingTimeline';
import TrackingWidget from '../components/TrackingWidget';
import { EmptyState, ErrorState, LoadingState } from '../components/StateBlocks';
import { DEMO_SHIPMENTS, findShipmentById, getSavedShipments } from '../data/courierData';

export default function TrackShipmentPage() {
  const { trackingId: routeParamId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const cleanedQueryId = (searchParams.get('id') || routeParamId || '').trim().toUpperCase();

  const [lookupResult, setLookupResult] = useState({ id: '', shipment: null });
  const [savedBookings] = useState(() => getSavedShipments());

  useEffect(() => {
    if (!cleanedQueryId) return undefined;

    const timer = setTimeout(() => {
      const found = findShipmentById(cleanedQueryId);
      setLookupResult({ id: cleanedQueryId, shipment: found });
    }, 400);

    return () => clearTimeout(timer);
  }, [cleanedQueryId]);

  const isLoading = Boolean(cleanedQueryId) && lookupResult.id !== cleanedQueryId;
  const shipment = cleanedQueryId && lookupResult.id === cleanedQueryId ? lookupResult.shipment : null;
  const isError = Boolean(cleanedQueryId) && !isLoading && !shipment;

  const handleTrack = (id) => {
    setSearchParams({ id });
  };

  return (
    <div className="bg-[#F7F7F7] min-h-[calc(100vh-140px)]">
      {/* Dark Search Header */}
      <section className="bg-[#202124] text-[#FFFFFF] py-12 sm:py-16 border-b-4 border-[#FFD400]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFD400] text-[#202124] text-xs font-extrabold uppercase tracking-wider mb-4">
            <Search className="w-3.5 h-3.5 text-[#D71920]" />
            Real-Time Parcel Tracking
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            Track Your MS Delivery Consignment
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#D1D5DB] max-w-xl mx-auto">
            Enter your airway bill ID to inspect live sortation scans, rider dispatch, and
            estimated delivery time.
          </p>

          <div className="mt-7 text-left">
            <TrackingWidget
              key={cleanedQueryId || 'empty'}
              initialValue={cleanedQueryId}
              onTrack={handleTrack}
            />
          </div>
        </div>
      </section>

      {/* Result Area */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
        {isLoading && (
          <LoadingState
            title={`Locating ${cleanedQueryId}...`}
            subtitle="Querying MS Delivery regional hubs and linehaul telemetry."
          />
        )}

        {!cleanedQueryId && (
          <EmptyState
            title="Enter an Airway Bill Number to Begin"
            subtitle="Use the search bar above or pick one of the sample consignment IDs below to inspect a live tracking timeline."
            action={
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {DEMO_SHIPMENTS.map((demo) => (
                  <button
                    key={demo.trackingId}
                    type="button"
                    onClick={() => handleTrack(demo.trackingId)}
                    className="px-4 py-2 rounded-xl bg-[#FFD400] hover:bg-[#EBC300] text-[#202124] text-xs font-extrabold transition-colors cursor-pointer"
                  >
                    {demo.trackingId} ({demo.status})
                  </button>
                ))}
              </div>
            }
          />
        )}

        {isError && (
          <ErrorState
            title={`No Shipment Found for "${cleanedQueryId}"`}
            subtitle="Double-check your MS Delivery airway bill number (format: MS-XXXXXXX) or try one of our active demo shipments."
            onRetry={() => setSearchParams({})}
            retryLabel="Clear Search"
          />
        )}

        {!isLoading && shipment && <TrackingTimeline shipment={shipment} />}

        {/* Recent Bookings from Local Browser Session */}
        {savedBookings.length > 0 && (
          <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="font-display text-base font-extrabold text-[#202124]">
                  Your Recently Booked Shipments
                </h3>
                <p className="text-xs text-[#5F6368]">
                  Shipments created via Book a Shipment in this browser session.
                </p>
              </div>
              <Link
                to="/book"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#D71920] hover:underline"
              >
                <PackagePlus className="w-4 h-4" />
                <span>Book Another</span>
              </Link>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {savedBookings.map((item) => (
                <button
                  key={item.trackingId}
                  type="button"
                  onClick={() => handleTrack(item.trackingId)}
                  className="px-3.5 py-2 rounded-xl bg-[#FFF7CC] hover:bg-[#FFD400] border border-[#FFD400] text-xs font-extrabold text-[#202124] cursor-pointer transition-colors"
                >
                  {item.trackingId} • {item.destination.split('(')[0].trim()}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
