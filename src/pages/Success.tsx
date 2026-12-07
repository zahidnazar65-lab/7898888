import { useEffect, useState } from 'react';
import {
  CheckCircle2, PartyPopper, Share2, Copy, ArrowLeft, ArrowRight,
  Search, MessageCircle, Wallet, User, CreditCard, Hash, Clock,
  Info
} from 'lucide-react';
import { navigate } from '@/lib/router';
import { incrementShareCount } from '@/lib/data';
import { loadLastApplication } from '@/lib/lastApplication';
import { VideoAdButton } from '@/components/VideoAd';
import type { Application } from '@/lib/supabase';

function getShareUrl(): string {
  return window.location.origin;
}

function getShareMessage(): string {
  return `سلام! میں نے پاکستان مالی امداد اسکیم میں Rs. 10,000 کی درخواست بھیجی ہے۔ آپ بھی درخواست دیں اور امداد حاصل کریں`;
}

export default function Success() {
  const [app, setApp] = useState<Application | null>(null);
  const [shareCount, setShareCount] = useState(0);
  const [copied, setCopied] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [shareNote, setShareNote] = useState('');

  useEffect(() => {
    const stored = loadLastApplication();
    if (stored) {
      setApp(stored);
      setShareCount(stored.shared_count || 0);
    } else {
      navigate('/apply');
    }
    setLoaded(true);
  }, []);

  const TARGET_SHARES = 30;
  const progressPct = Math.min((shareCount / TARGET_SHARES) * 100, 100);
  const allShared = shareCount >= TARGET_SHARES;

  const [sharing, setSharing] = useState(false);

  async function handleWhatsAppShare() {
    if (sharing || allShared) return;
    setSharing(true);
    setShareNote('');

    const url = getShareUrl();
    const message = getShareMessage();
    let sharedSuccessfully = false;

    // Use native Web Share API when available (Android share sheet — WhatsApp + WhatsApp Business)
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'پاکستان مالی امداد اسکیم',
          text: message,
          url: url,
        });
        sharedSuccessfully = true;
      } catch (err) {
        // User returned from the share sheet — treat as a friendly return, not an error
        if (err instanceof Error && err.name === 'AbortError') {
          setShareNote('آپ واٹس ایپ سے واپس آ گئے ہیں۔ شیئر کرنے کے لیے دوبارہ دبائیں۔');
        } else {
          // Web Share API failed for another reason — fall back to wa.me
          const waUrl = `https://wa.me/?text=${encodeURIComponent(`${message} ${url}`)}`;
          window.open(waUrl, '_blank');
          sharedSuccessfully = true;
        }
      }
    } else {
      // No Web Share API — open wa.me link directly
      const waUrl = `https://wa.me/?text=${encodeURIComponent(`${message} ${url}`)}`;
      window.open(waUrl, '_blank');
      sharedSuccessfully = true;
    }

    // Only increment count for a verifiable share action
    if (sharedSuccessfully && app && shareCount < TARGET_SHARES) {
      try {
        await incrementShareCount(app.id);
        setShareCount((c) => Math.min(c + 1, TARGET_SHARES));
      } catch {
        // Count update failed silently — don't bother the user with an error
      }
    }
    setSharing(false);
  }

  async function copyLink() {
    const url = getShareUrl();
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = url;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // Clipboard not available — silently ignore
      }
      document.body.removeChild(textarea);
    }
  }

  if (!loaded || !app) return null;

  const appId = app.id.slice(0, 8).toUpperCase();

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-green-50/30 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Main Congratulations Card */}
        <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden animate-scale-in">
          {/* Top gradient banner */}
          <div className="gradient-green h-28 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/4" />
            <div className="absolute top-0 left-0 w-32 h-32 bg-green-300/15 rounded-full -translate-y-1/2 -translate-x-1/3" />
          </div>

          {/* Checkmark badge */}
          <div className="relative -mt-14 flex justify-center">
            <div className="inline-flex w-28 h-28 rounded-full gradient-green items-center justify-center shadow-xl border-4 border-white animate-pulse-green">
              <CheckCircle2 className="w-16 h-16 text-white" />
            </div>
          </div>

          {/* Content */}
          <div className="px-6 sm:px-10 pb-10 text-center">
            {/* Party popper badge */}
            <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-4 py-1.5 mb-5 mt-4">
              <PartyPopper className="w-4 h-4 text-amber-600" />
              <span className="font-urdu text-xs text-amber-700 font-medium">درخواست کامیاب</span>
            </div>

            <h1 className="font-urdu text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              مبارک ہو!
            </h1>

            <p className="font-urdu text-base sm:text-lg text-gray-600 leading-loose mb-6 max-w-lg mx-auto">
              مبارک ہو! آپ کی درخواست کامیابی سے موصول ہو چکی ہے۔ آپ کی درخواست کی جانچ کے بعد ادائیگی کی صورتحال سے آگاہ کیا جائے گا۔
            </p>

            {/* Application details card */}
            <div className="bg-gradient-to-br from-green-50 to-green-50/50 rounded-2xl p-6 text-right mb-6 border border-green-100">
              <h3 className="font-urdu text-sm font-bold text-green-800 mb-4 text-center">
                درخواست کی تفصیلات
              </h3>
              <div className="space-y-3">
                {/* Name */}
                <div className="flex items-center justify-between py-2 border-b border-green-100">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-green-600" />
                    <span className="font-urdu text-sm text-gray-400">نام</span>
                  </div>
                  <span className="font-urdu text-sm font-bold text-gray-800">{app.full_name}</span>
                </div>

                {/* Application ID */}
                <div className="flex items-center justify-between py-2 border-b border-green-100">
                  <div className="flex items-center gap-2">
                    <Hash className="w-4 h-4 text-green-600" />
                    <span className="font-urdu text-sm text-gray-400">درخواست نمبر</span>
                  </div>
                  <span className="font-mono text-sm font-bold text-gray-800" dir="ltr">#{appId}</span>
                </div>

                {/* Payment method */}
                <div className="flex items-center justify-between py-2 border-b border-green-100">
                  <div className="flex items-center gap-2">
                    <Wallet className="w-4 h-4 text-green-600" />
                    <span className="font-urdu text-sm text-gray-400">ادائیگی کا طریقہ</span>
                  </div>
                  <span className="text-sm font-bold text-gray-800" dir="ltr">{app.payment_method}</span>
                </div>

                {/* Wallet account name */}
                {app.wallet_account_name && (
                  <div className="flex items-center justify-between py-2 border-b border-green-100">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-green-600" />
                      <span className="font-urdu text-sm text-gray-400">واallet اکاؤنٹ نام</span>
                    </div>
                    <span className="font-urdu text-sm font-bold text-gray-800">{app.wallet_account_name}</span>
                  </div>
                )}

                {/* Wallet number */}
                {app.wallet_number && (
                  <div className="flex items-center justify-between py-2 border-b border-green-100">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-green-600" />
                      <span className="font-urdu text-sm text-gray-400">واallet نمبر</span>
                    </div>
                    <span className="text-sm font-bold text-gray-800" dir="ltr">{app.wallet_number}</span>
                  </div>
                )}

                {/* Payment status */}
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-green-600" />
                    <span className="font-urdu text-sm text-gray-400">ادائیگی کی حالت</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-700 text-xs px-3 py-1 rounded-full font-urdu font-bold">
                    <Clock className="w-3 h-3" />
                    تصدیق زیر التواء
                  </span>
                </div>
              </div>
            </div>

            {/* Sharing prompt message */}
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6 text-right">
              <p className="font-urdu text-sm text-green-800 leading-loose">
                مبارک ہو! آپ کی درخواست کامیابی سے موصول ہو گئی ہے۔ اپنی درخواست کا Last مرحلہ مکمل کرنے کے لیے اسے پانچ دوستوں کے ساتھ شیئر کریں۔<br />
                یہ سریہ جیسے کمپلیٹ ہوگا، آپ کی درخواست پر فوری ایکشن ہوگا۔
              </p>
            </div>
          </div>
        </div>

        {/* WhatsApp Sharing Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mt-6 animate-fade-up delay-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-green-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-urdu text-lg font-bold text-gray-900">
                30 دوستوں تک یہ معلومات پہنچائیں
              </h3>
              <p className="font-urdu text-xs text-gray-400">
                یہ رضاکارانہ ہے — امداد حاصل کرنے کے لیے لازمی نہیں
              </p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-urdu text-sm text-gray-600">اشتراک کی پیش رفت</span>
              <span className="font-bold text-sm text-green-700" dir="ltr">{Math.round(progressPct)}%</span>
            </div>
            <div className="h-3.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full gradient-green rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            {allShared && (
              <p className="font-urdu text-sm text-green-700 mt-3 flex items-center justify-center gap-1.5 animate-fade-in">
                <CheckCircle2 className="w-4 h-4" />
                شکریہ! آپ کا اشتراک کا ہدف مکمل ہو گیا ہے۔
              </p>
            )}
          </div>

          {/* Sharing instructions */}
          <div className="mb-4 bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-center gap-2">
            <Info className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <p className="font-urdu text-xs text-amber-800 leading-loose">
              آپ یہ معلومات 20 دوستوں کے ساتھ یا 10 WhatsApp گروپس میں شیئر کر سکتے ہیں۔
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleWhatsAppShare}
              disabled={allShared || sharing}
              className={`flex-1 px-6 py-3.5 rounded-xl font-urdu font-bold transition-all inline-flex items-center justify-center gap-2 shadow-md ${
                allShared || sharing
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-[#25D366] text-white hover:bg-[#1da851]'
              }`}
            >
              <MessageCircle className="w-5 h-5" />
              {sharing ? 'شیئر ہو رہا ہے...' : allShared ? 'اشتراک مکمل' : 'واٹس ایپ پر شیئر کریں'}
            </button>
            <button
              onClick={copyLink}
              className="flex-1 bg-gray-100 text-gray-700 px-6 py-3.5 rounded-xl font-urdu font-bold hover:bg-gray-200 transition-all inline-flex items-center justify-center gap-2"
            >
              {copied ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  کاپی ہو گیا!
                </>
              ) : (
                <>
                  <Copy className="w-5 h-5" />
                  لنک کاپی کریں
                </>
              )}
            </button>
          </div>

          {/* Friendly return message from WhatsApp */}
          {shareNote && (
            <div className="mt-3 bg-green-50 border border-green-200 rounded-xl p-3 flex items-start gap-2 animate-fade-in">
              <MessageCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="font-urdu text-xs text-green-700 leading-loose">
                {shareNote}
              </p>
            </div>
          )}

          {/* Voluntary notice */}
          <div className="mt-4 flex items-start gap-2 bg-blue-50 rounded-xl p-3">
            <Share2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
            <p className="font-urdu text-xs text-blue-700 leading-loose">
              اشتراک کرنا اختیاری ہے۔ امداد حاصل کرنے کے لیے اشتراک لازمی نہیں۔ ہم آپ کی رازداری کا احترام کرتے ہیں۔
            </p>
          </div>

          {/* Final step — only shown when sharing reaches 100% through genuine actions */}
          {allShared && (
            <div className="mt-6 bg-gradient-to-br from-green-50 to-green-100/50 border-2 border-green-300 rounded-2xl p-6 text-center animate-scale-in">
              <div className="inline-flex w-16 h-16 rounded-full gradient-green items-center justify-center shadow-lg border-4 border-white mb-4">
                <CheckCircle2 className="w-9 h-9 text-white" />
              </div>
              <h4 className="font-urdu text-lg font-bold text-gray-900 mb-2">
                اشتراک مکمل ہو چکا ہے!
              </h4>
              <p className="font-urdu text-sm text-gray-600 leading-loose mb-5">
                آپ نے اشتراک کا ہدف مکمل کر لیا ہے۔ اپنی درخواست کا آخری مرحلہ مکمل کریں۔
              </p>
              <button
                onClick={() => navigate('/status')}
                className="btn-primary px-8 py-3.5 rounded-xl font-bold text-base inline-flex items-center justify-center gap-2 shadow-lg w-full sm:w-auto"
              >
                <ArrowRight className="w-5 h-5" />
                Complete Last Step
              </button>
            </div>
          )}
        </div>

        {/* Status check prompt message */}
        <div className="bg-green-50 border border-green-200 rounded-2xl p-5 mt-6 text-center animate-fade-up delay-300">
          <p className="font-urdu text-sm text-green-800 leading-loose mb-4">
            آپ کی درخواست کا عمل جاری ہے۔ اپنی درخواست اور ادائیگی کی اصل صورتحال یہاں چیک کریں۔
          </p>
          <button
            onClick={() => navigate('/status')}
            className="btn-primary px-8 py-3.5 rounded-xl font-urdu font-bold inline-flex items-center gap-2 shadow-lg"
          >
            <Search className="w-5 h-5" />
            درخواست کی حالت چیک کریں
          </button>
        </div>

        {/* Optional video ad — voluntary, at the very end of the page */}
        <div className="text-center mt-6">
          <VideoAdButton />
        </div>

        {/* Back to home */}
        <button
          onClick={() => navigate('/')}
          className="w-full mt-6 text-center font-urdu text-sm text-gray-400 hover:text-green-700 transition-colors inline-flex items-center justify-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          صفحہ اول پر واپس جائیں
        </button>
      </div>
    </div>
  );
}
