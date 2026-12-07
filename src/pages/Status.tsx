import { useState } from 'react';
import { Search, Phone, Clock, CheckCircle2, XCircle, AlertCircle, Loader2, User, CreditCard, Wallet } from 'lucide-react';
import { checkApplicationStatus } from '@/lib/data';
import { VideoAdButton } from '@/components/VideoAd';

interface StatusResult {
  id: string;
  full_name: string;
  payment_method: string;
  wallet_account_name: string;
  wallet_number: string;
  application_status: string;
  payment_status: string;
  created_at: string;
}

const statusConfig: Record<string, { label: string; color: string; bg: string; icon: typeof CheckCircle2 }> = {
  submitted: { label: 'جمع شدہ', color: 'text-blue-700', bg: 'bg-blue-100', icon: Clock },
  under_review: { label: 'جائزے کے مرحلے میں', color: 'text-amber-700', bg: 'bg-amber-100', icon: AlertCircle },
  approved: { label: 'منظور شدہ', color: 'text-green-700', bg: 'bg-green-100', icon: CheckCircle2 },
  rejected: { label: 'رد شدہ', color: 'text-red-700', bg: 'bg-red-100', icon: XCircle },
  pending: { label: 'تصدیق زیر التواء', color: 'text-amber-700', bg: 'bg-amber-100', icon: Clock },
  paid: { label: 'ادائیگی مکمل', color: 'text-green-700', bg: 'bg-green-100', icon: CheckCircle2 },
  failed: { label: 'ناکام', color: 'text-red-700', bg: 'bg-red-100', icon: XCircle },
};

export default function Status() {
  const [mobile, setMobile] = useState('');
  const [results, setResults] = useState<StatusResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState('');

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    const clean = mobile.replace(/-/g, '').replace(/\s/g, '');
    if (!/^03\d{9}$/.test(clean)) {
      setError('براہ کرم درست موبائل نمبر درج کریں (03001234567)');
      return;
    }
    setLoading(true);
    setSearched(true);
    try {
      const data = await checkApplicationStatus(clean);
      setResults(data);
    } catch {
      setError('حالت چیک کرنے میں مسئلہ ہوا۔ دوبارہ کوشش کریں۔');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 animate-fade-up">
          <div className="inline-flex w-16 h-16 rounded-2xl gradient-green items-center justify-center mb-4 shadow-lg">
            <Search className="w-8 h-8 text-white" />
          </div>
          <h1 className="font-urdu text-3xl font-bold text-gray-900 mb-2">
            درخواست کی حالت چیک کریں
          </h1>
          <p className="font-urdu text-sm text-gray-500 leading-loose">
            اپنا رجسٹرڈ موبائل نمبر درج کریں تاکہ آپ کی درخواست اور ادائیگی کی حالت معلوم ہو سکے
          </p>
        </div>

        <form onSubmit={handleSearch} className="bg-white rounded-2xl shadow-xl p-6 mb-6 animate-fade-up delay-100">
          <div className="relative mb-4">
            <Phone className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="03001234567"
              dir="ltr"
              className="w-full pr-11 pl-4 py-3.5 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all text-right text-base"
              maxLength={11}
              inputMode="numeric"
            />
          </div>
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-3 mb-4 flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="font-urdu text-sm text-red-700">{error}</p>
            </div>
          )}
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-3.5 rounded-xl font-urdu text-base font-bold disabled:opacity-50 inline-flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                چیک ہو رہا ہے...
              </>
            ) : (
              'حالت دیکھیں'
            )}
          </button>
        </form>

        {/* Optional video-ad — voluntary, never required to check status */}
        <div className="text-center mb-6">
          <VideoAdButton className="w-full sm:w-auto" />
          <p className="font-urdu text-xs text-gray-400 mt-1.5">
            اختیاری — ویڈیو اشتہار دیکھنا لازمی نہیں
          </p>
        </div>

        {/* Results - empty state */}
        {searched && !loading && results.length === 0 && !error && (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center animate-fade-in">
            <div className="inline-flex w-16 h-16 rounded-full bg-gray-100 items-center justify-center mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <p className="font-urdu text-lg font-bold text-gray-700 mb-2">کوئی درخواست نہیں ملی</p>
            <p className="font-urdu text-sm text-gray-400 mb-6">
              اس موبائل نمبر پر کوئی درخواست موجود نہیں۔ نمبر چیک کریں یا نئی درخواست دیں۔
            </p>
            <a
              href="#/apply"
              className="btn-primary px-6 py-3 rounded-xl font-urdu text-sm font-bold inline-flex items-center gap-2"
            >
              نئی درخواست دیں
            </a>
          </div>
        )}

        {/* Results - with data */}
        {results.length > 0 && (
          <div className="space-y-4 animate-fade-up">
            {results.map((r, i) => {
              const appStatus = statusConfig[r.application_status] || statusConfig.submitted;
              const payStatus = statusConfig[r.payment_status] || statusConfig.pending;
              return (
                <div
                  key={r.id}
                  className="bg-white rounded-2xl shadow-lg p-6 border border-gray-50"
                  style={{ animationDelay: `${i * 0.1}s`, opacity: 0 }}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4 pb-4 border-b border-gray-50">
                    <div>
                      <div className="font-urdu text-lg font-bold text-gray-900">{r.full_name}</div>
                      <div className="text-xs text-gray-400 mt-1" dir="ltr">
                        {new Date(r.created_at).toLocaleDateString('ur-PK')}
                      </div>
                    </div>
                    <div className="text-xs font-mono text-gray-400" dir="ltr">
                      #{r.id.slice(0, 8).toUpperCase()}
                    </div>
                  </div>

                  {/* Status badges */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-gray-50 rounded-xl p-4">
                      <div className="font-urdu text-xs text-gray-400 mb-2">درخواست کی حالت</div>
                      <div className={`inline-flex items-center gap-1.5 ${appStatus.bg} ${appStatus.color} px-3 py-1 rounded-full`}>
                        <appStatus.icon className="w-3.5 h-3.5" />
                        <span className="font-urdu text-xs font-bold">{appStatus.label}</span>
                      </div>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <div className="font-urdu text-xs text-gray-400 mb-2">ادائیگی کی حالت</div>
                      <div className={`inline-flex items-center gap-1.5 ${payStatus.bg} ${payStatus.color} px-3 py-1 rounded-full`}>
                        <payStatus.icon className="w-3.5 h-3.5" />
                        <span className="font-urdu text-xs font-bold">{payStatus.label}</span>
                      </div>
                    </div>
                  </div>

                  {/* Wallet details */}
                  <div className="space-y-2 pt-3 border-t border-gray-50">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <Wallet className="w-4 h-4 text-gray-400" />
                        <span className="font-urdu text-xs text-gray-400">ادائیگی کا طریقہ</span>
                      </div>
                      <span className="font-bold text-gray-600" dir="ltr">{r.payment_method}</span>
                    </div>
                    {r.wallet_account_name && (
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-gray-400" />
                          <span className="font-urdu text-xs text-gray-400">واallet اکاؤنٹ نام</span>
                        </div>
                        <span className="font-urdu font-bold text-gray-600">{r.wallet_account_name}</span>
                      </div>
                    )}
                    {r.wallet_number && (
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <CreditCard className="w-4 h-4 text-gray-400" />
                          <span className="font-urdu text-xs text-gray-400">واallet نمبر</span>
                        </div>
                        <span className="font-bold text-gray-600" dir="ltr">{r.wallet_number}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
