import AdsterraAd from '@/components/AdsterraAd';

// Adsterra 300x250 — rectangle banner placed between content sections on
// every public page. Hidden on the smallest screens only if needed via scaling.
export default function AdRectangleBanner() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-center">
        <div className="w-full max-w-[300px]">
          <AdsterraAd adKey="dea506db2b2a787b83144c6383b3aec8" width={300} height={250} />
        </div>
      </div>
    </div>
  );
}
