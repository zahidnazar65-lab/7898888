import { useState } from 'react';
import {
  User, Phone, Wallet, CheckCircle2, AlertCircle, Shield,
  ArrowRight, Smartphone, CreditCard, Info, Loader2
} from 'lucide-react';
import { submitApplication } from '@/lib/data';
import { saveLastApplication } from '@/lib/lastApplication';
import { VideoAdButton } from '@/components/VideoAd';
import { useContent } from '@/lib/content';
import { navigate } from '@/lib/router';

const MOBILE_REGEX = /^03\d{9}$/;
const NAME_REGEX = /^[\u0600-\u06FF\u0750-\u077Fa-zA-Z\s.'-]{3,80}$/;

export default function Apply() {
  const { schemes } = useContent();
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'JazzCash' | 'Easypaisa' | ''>('');
  const [walletAccountName, setWalletAccountName] = useState('');
  const [walletNumber, setWalletNumber] = useState('');
  const [schemeId, setSchemeId] = useState<string>('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function handlePaymentMethodChange(method: 'JazzCash' | 'Easypaisa') {
    setPaymentMethod(method);
    setWalletAccountName('');
    setWalletNumber('');
  }

  function validate(): boolean {
    if (!fullName.trim()) {
      setError('براہ کرم اپنا مکمل نام درج کریں');
      return false;
    }
    if (!NAME_REGEX.test(fullName.trim())) {
      setError('نام میں کم از کم 3 حروف ہوں۔ صرف حروف، خالی جگہ اور نقطہ کی اجازت ہے۔');
      return false;
    }

    const cleanMobile = mobile.replace(/-/g, '').replace(/\s/g, '');
    if (!cleanMobile) {
      setError('براہ کرم اپنا موبائل نمبر درج کریں');
      return false;
    }
    if (!MOBILE_REGEX.test(cleanMobile)) {
      setError('موبائل نمبر 03 سے شروع ہو اور 11 ہندسوں پر مشتمل ہو (مثال: 03001234567)');
      return false;
    }

    if (!paymentMethod) {
      setError('براہ کرم ادائیگی کا طریقہ منتخب کریں (JazzCash یا Easypaisa)');
      return false;
    }

    if (!walletAccountName.trim()) {
      setError(`براہ کرم اپنے ${paymentMethod} اکاؤنٹ ہولڈر کا نام درج کریں`);
      return false;
    }
    if (!NAME_REGEX.test(walletAccountName.trim())) {
      setError('اکاؤنٹ ہولڈر کا نام کم از کم 3 حروف پر مشتمل ہو۔ صرف حروف کی اجازت ہے۔');
      return false;
    }

    const cleanWallet = walletNumber.replace(/-/g, '').replace(/\s/g, '');
    if (!cleanWallet) {
      setError(`براہ کرم اپنا ${paymentMethod} واallet نمبر درج کریں`);
      return false;
    }
    if (!MOBILE_REGEX.test(cleanWallet)) {
      setError(`${paymentMethod} واallet نمبر 03 سے شروع ہو اور 11 ہندسوں پر مشتمل ہو (مثال: 03001234567)`);
      return false;
    }

    if (cleanMobile === cleanWallet) {
      setError('موبائل نمبر اور واallet نمبر ایک جیسے نہیں ہونے چاہئیں۔ الگ نمبر استعمال کریں۔');
      return false;
    }

    return true;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      const cleanMobile = mobile.replace(/-/g, '').replace(/\s/g, '');
      const cleanWallet = walletNumber.replace(/-/g, '').replace(/\s/g, '');
      const app = await submitApplication({
        full_name: fullName.trim(),
        mobile_number: cleanMobile,
        payment_method: paymentMethod as 'JazzCash' | 'Easypaisa',
        wallet_account_name: walletAccountName.trim(),
        wallet_number: cleanWallet,
        scheme_id: schemeId || null,
      });
      if (!app || !app.id) {
        throw new Error('invalid_response');
      }
      saveLastApplication(app);
      navigate('/success');
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : String(err);
      if (errMsg.includes('45001') || errMsg.includes('رجسٹرڈ')) {
        setError('یہ اکاؤنٹ پہلے سے رجسٹرڈ ہے۔');
      } else if (errMsg.includes('invalid_response')) {
        setError('درخواست محفوظ تو ہوئی مگر تصدیق موصول نہیں ہوئی۔ براہ کرم حالت چیک کریں۔');
      } else if (errMsg.includes('Failed to fetch') || errMsg.includes('NetworkError') || errMsg.includes('fetch')) {
        setError('انٹرنیٹ کا مسئلہ: درخواست نہیں پہنچی۔ براہ کرم اپنا کنکشن چیک کر کے دوبارہ کوشش کریں۔');
      } else {
        setError('درخواست بھیجنے میں مسئلہ ہوا۔ براہ کرم دوبارہ کوشش کریں۔');
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-up">
          <div className="inline-flex w-16 h-16 rounded-2xl gradient-green items-center justify-center mb-4 shadow-lg">
            <Wallet className="w-8 h-8 text-white" />
          </div>
          <h1 className="font-urdu text-3xl font-bold text-gray-900 mb-2">
            امداد کی درخواست
          </h1>
          <p className="font-urdu text-sm text-gray-500 leading-loose">
            درج ذیل معلومات درج کریں۔ یہ معلومات محفوظ اور صرف اس مہم کے لیے استعمال ہوں گی۔
          </p>
        </div>

        {/* Security notice */}
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6 flex items-start gap-3 animate-fade-up delay-100">
          <Shield className="w-5 h-5 text-green-700 flex-shrink-0 mt-0.5" />
          <div className="font-urdu text-sm text-green-800 leading-loose">
            <strong>محفوظ درخواست:</strong> ہم صرف نام، موبائل نمبر، ادائیگی کا طریقہ اور واallet معلومات مانگتے ہیں۔ ہم کبھی بھی CNIC کی تصویر، OTP، PIN یا پاس ورڈ نہیں مانگتے۔
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 space-y-6 animate-fade-up delay-200"
        >
          {/* Full Name */}
          <div>
            <label className="block font-urdu text-sm font-bold text-gray-700 mb-2">
              مکمل نام
            </label>
            <div className="relative">
              <User className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="آپ کا مکمل نام"
                className="w-full pr-11 pl-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all font-urdu text-base"
                maxLength={80}
              />
            </div>
            <p className="font-urdu text-xs text-gray-400 mt-1.5">
              کم از کم 3 حروف — حروف اور خالی جگہ کی اجازت ہے
            </p>
          </div>

          {/* Mobile */}
          <div>
            <label className="block font-urdu text-sm font-bold text-gray-700 mb-2">
              موبائل نمبر
            </label>
            <div className="relative">
              <Phone className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="03001234567"
                dir="ltr"
                className="w-full pr-11 pl-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all text-right text-base"
                maxLength={11}
                inputMode="numeric"
              />
            </div>
            <p className="font-urdu text-xs text-gray-400 mt-1.5">
              درست پاکستانی موبائل نمبر درج کریں — 03 سے شروع، 11 ہندسے (مثال: 03001234567)
            </p>
          </div>

          {/* Scheme selection */}
          {schemes.length > 0 && (
            <div>
              <label className="block font-urdu text-sm font-bold text-gray-700 mb-2">
                اسکیم (اختیاری)
              </label>
              <select
                value={schemeId}
                onChange={(e) => setSchemeId(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all font-urdu text-base bg-white"
              >
                <option value="">کوئی اسکیم منتخب نہیں</option>
                {schemes.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title_ur || s.title}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Payment Method */}
          <div>
            <label className="block font-urdu text-sm font-bold text-gray-700 mb-3">
              ادائیگی کا طریقہ
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => handlePaymentMethodChange('JazzCash')}
                className={`relative p-4 rounded-xl border-2 transition-all ${
                  paymentMethod === 'JazzCash'
                    ? 'border-green-600 bg-green-50'
                    : 'border-gray-200 hover:border-green-300'
                }`}
              >
                <Smartphone className="w-8 h-8 mx-auto mb-2 text-green-700" />
                <div className="font-bold text-sm" dir="ltr">JazzCash</div>
                {paymentMethod === 'JazzCash' && (
                  <CheckCircle2 className="absolute top-2 right-2 w-5 h-5 text-green-600" />
                )}
              </button>
              <button
                type="button"
                onClick={() => handlePaymentMethodChange('Easypaisa')}
                className={`relative p-4 rounded-xl border-2 transition-all ${
                  paymentMethod === 'Easypaisa'
                    ? 'border-green-600 bg-green-50'
                    : 'border-gray-200 hover:border-green-300'
                }`}
              >
                <Smartphone className="w-8 h-8 mx-auto mb-2 text-green-700" />
                <div className="font-bold text-sm" dir="ltr">Easypaisa</div>
                {paymentMethod === 'Easypaisa' && (
                  <CheckCircle2 className="absolute top-2 right-2 w-5 h-5 text-green-600" />
                )}
              </button>
            </div>
          </div>

          {/* Dynamic wallet fields */}
          {paymentMethod && (
            <div className="bg-green-50/50 rounded-2xl p-5 space-y-4 animate-fade-up border border-green-100">
              <div className="flex items-start gap-2 mb-2">
                <Info className="w-4 h-4 text-green-700 flex-shrink-0 mt-0.5" />
                <p className="font-urdu text-xs text-green-800 leading-loose">
                  {paymentMethod} پر آپ کو امداد کی رقم بھیجنے کے لیے ہمیں آپ کے واallet اکاؤنٹ کا نام اور نمبر درکار ہے۔ یہ معلومات صرف ادائیگی کے لیے استعمال ہوں گی۔
                </p>
              </div>

              {/* Wallet account holder name */}
              <div>
                <label className="block font-urdu text-sm font-bold text-gray-700 mb-2">
                  {paymentMethod} اکاؤنٹ ہولڈر کا نام
                </label>
                <div className="relative">
                  <User className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={walletAccountName}
                    onChange={(e) => setWalletAccountName(e.target.value)}
                    placeholder={`${paymentMethod} اکاؤنٹ پر موجود نام`}
                    className="w-full pr-11 pl-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all font-urdu text-base bg-white"
                    maxLength={80}
                  />
                </div>
                <p className="font-urdu text-xs text-gray-400 mt-1.5">
                  وہ نام درج کریں جو آپ کے {paymentMethod} اکاؤنٹ پر درج ہے
                </p>
              </div>

              {/* Wallet number */}
              <div>
                <label className="block font-urdu text-sm font-bold text-gray-700 mb-2">
                  {paymentMethod} واallet نمبر
                </label>
                <div className="relative">
                  <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="tel"
                    value={walletNumber}
                    onChange={(e) => setWalletNumber(e.target.value)}
                    placeholder="03001234567"
                    dir="ltr"
                    className="w-full pr-11 pl-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all text-right text-base bg-white"
                    maxLength={11}
                    inputMode="numeric"
                  />
                </div>
                <p className="font-urdu text-xs text-gray-400 mt-1.5">
                  درست پاکستانی موبائل نمبر — 03 سے شروع، 11 ہندسے
                </p>
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3 animate-fade-in">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="font-urdu text-sm text-red-700 leading-loose">{error}</p>
            </div>
          )}

          {/* Optional video ad — voluntary, never required to submit */}
          <div className="text-center pt-1">
            <VideoAdButton className="w-full sm:w-auto" />
            <p className="font-urdu text-xs text-gray-400 mt-1.5">
              اختیاری — درخواست دینے کے لیے اشتہار دیکھنا لازمی نہیں
            </p>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="btn-primary w-full py-4 rounded-xl font-urdu text-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
          >
            {submitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                بھیجا جا رہا ہے...
              </>
            ) : (
              'درخواست جمع کرائیں'
            )}
          </button>

          {/* Back link */}
          <button
            type="button"
            onClick={() => navigate('/')}
            className="w-full text-center font-urdu text-sm text-gray-400 hover:text-green-700 transition-colors"
          >
            واپس صفحہ اول پر
          </button>
        </form>

        {/* Trust badges */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-gray-400 animate-fade-up delay-300">
          <div className="flex items-center gap-1.5">
            <Shield className="w-4 h-4" />
            <span className="font-urdu">محفوظ اور خفیہ</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            <span className="font-urdu">کوئی چھپی فیس نہیں</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ArrowRight className="w-4 h-4" />
            <span className="font-urdu">فوری جواب</span>
          </div>
        </div>
      </div>
    </div>
  );
}
