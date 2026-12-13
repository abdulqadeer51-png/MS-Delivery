import { Link } from 'react-router-dom';
import { ArrowLeft, Compass, Search } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="py-20 bg-[#F7F7F7] min-h-[65vh] flex items-center">
      <div className="max-w-xl mx-auto px-4 text-center">
        <div className="mx-auto w-16 h-16 rounded-2xl bg-[#FFD400] text-[#202124] flex items-center justify-center mb-5 shadow-xs">
          <Compass className="w-8 h-8" />
        </div>
        <span className="px-3 py-1 rounded-full bg-[#202124] text-[#FFD400] text-xs font-extrabold uppercase tracking-wider">
          Error 404
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#202124] mt-4">
          Route Not Found
        </h1>
        <p className="text-sm sm:text-base text-[#5F6368] mt-2.5 leading-relaxed">
          The page you are looking for may have moved or the URL is incorrect. Head back
          to MS Delivery home or track a parcel directly.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] text-sm font-extrabold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/track"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FFFFFF] border-2 border-[#202124] hover:bg-[#FFD400] text-[#202124] text-sm font-bold transition-colors"
          >
            <Search className="w-4 h-4" />
            <span>Track Shipment</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
