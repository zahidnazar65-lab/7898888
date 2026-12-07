import { useState } from 'react';
import { Landmark, Search, CalendarDays, Users, Video } from 'lucide-react';
import { PageWrapper } from '@/pages/InfoPages';
import { govSchemes, schemeCategories, type GovScheme } from '@/lib/govSchemes';

function StatusBadge({ scheme }: { scheme: GovScheme }) {
  const styles: Record<GovScheme['status'], string> = {
    active: 'bg-green-100 text-green-800 border-green-200',
    closed: 'bg-red-50 text-red-700 border-red-200',
    planned: 'bg-blue-50 text-blue-700 border-blue-200',
    awaiting: 'bg-amber-50 text-amber-800 border-amber-200',
  };
  return (
    <span className={`inline-flex items-center gap-1.5 border rounded-full px-3 py-1 font-urdu text-xs font-bold ${styles[scheme.status]}`}>
      <CalendarDays className="w-3 h-3" />
      {scheme.statusLabel}
    </span>
  );
}

function SchemeCard({ scheme }: { scheme: GovScheme }) {
  const [note, setNote] = useState('');

  return (
    <article className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow border border-gray-100 flex flex-col">
      <div className="h-44 overflow-hidden bg-green-50">
        <img src={scheme.imageUrl} alt={scheme.imageAlt} loading="lazy" className="w-full h-full object-cover" />
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="mb-2">
          <StatusBadge scheme={scheme} />
        </div>

        <h3 className="font-urdu text-lg font-bold text-gray-900 mb-2 leading-snug text-right">
          {scheme.title}
        </h3>

        <p className="font-urdu text-sm text-gray-600 leading-loose text-right mb-3">
          {scheme.description}
        </p>

        {scheme.eligibility && (
          <div className="bg-green-50/70 border border-green-100 rounded-xl p-3 mb-3 flex items-start gap-2 text-right">
            <Users className="w-4 h-4 text-green-700 flex-shrink-0 mt-1" />
            <p className="font-urdu text-xs text-gray-700 leading-loose">
              <strong className="text-green-800">اہلیت:</strong> {scheme.eligibility}
            </p>
          </div>
        )}

        {scheme.status === 'awaiting' && (
          <p className="font-urdu text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 mb-3 text-right">
            نئی رجسٹریشن کی تصدیق ابھی نہیں ہوئی۔
          </p>
        )}

        {/* Placeholder video button — link/video to be added later by the owner. */}
        <button
          type="button"
          onClick={() => {
            setNote('ویڈیو جلد دستیاب ہوگی۔');
            setTimeout(() => setNote(''), 2500);
          }}
          className="mt-auto inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl border-2 border-green-200 bg-white text-green-700 font-urdu text-sm font-bold hover:border-green-400 hover:bg-green-50 transition-all"
        >
          <Video className="w-4 h-4" />
          اپلائی کرنے کی ویڈیو دیکھیں
        </button>
        {note && <p className="font-urdu text-xs text-gray-500 mt-2 text-center">{note}</p>}
      </div>
    </article>
  );
}

export default function NewSchemesPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  const filtered = govSchemes.filter((s) => {
    const matchesCategory = category === 'all' || s.category === category;
    const matchesQuery = !query.trim() || s.title.includes(query.trim()) || s.description.includes(query.trim());
    return matchesCategory && matchesQuery;
  });

  return (
    <PageWrapper icon={Landmark} title="نئی سرکاری اسکیمیں 2026">
      <p className="font-urdu text-base text-gray-600 leading-loose text-right mb-6">
        پاکستان میں دستیاب سرکاری اسکیموں، مالی معاونت، سولر، کسانوں اور دیگر سرکاری پروگراموں کی معلومات ایک جگہ حاصل کریں۔
      </p>

      {/* Search bar */}
      <div className="relative mb-4">
        <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="اسکیم تلاش کریں..."
          className="w-full pr-11 pl-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all font-urdu text-sm text-right"
        />
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap gap-2 mb-8">
        {schemeCategories.map((c) => (
          <button
            key={c.key}
            onClick={() => setCategory(c.key)}
            className={`px-4 py-2 rounded-full font-urdu text-xs font-bold transition-all border ${
              category === c.key
                ? 'gradient-green text-white border-transparent shadow-sm'
                : 'bg-white text-gray-600 border-gray-200 hover:border-green-300'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Cards grid — 1 per row on mobile, multiple on desktop */}
      {filtered.length === 0 ? (
        <p className="font-urdu text-sm text-gray-500 text-center py-10">
          کوئی اسکیم نہیں ملی۔ تلاش کا لفظ بدل کر دوبارہ کوشش کریں۔
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((scheme) => (
            <SchemeCard key={scheme.id} scheme={scheme} />
          ))}
        </div>
      )}

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mt-8 flex gap-3 items-start text-right">
        <Landmark className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <p className="font-urdu text-sm text-amber-800 leading-loose">
          یہ ایک آزاد معلوماتی پلیٹ فارم ہے اور حکومت پاکستان کی آفیشل ویب سائٹ نہیں۔ ہر اسکیم کی اہلیت، رجسٹریشن اور ادائیگی کی تفصیلات صرف سرکاری ذرائع سے تصدیق کریں۔
        </p>
      </div>
    </PageWrapper>
  );
}
