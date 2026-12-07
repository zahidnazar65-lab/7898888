import { Shield, Mail, Phone, MapPin, Send, HelpCircle, FileText, Lock, Info, CheckCircle2, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { useContent } from '@/lib/content';
import { faqs } from '@/lib/faqs';
import { VideoAdButton } from '@/components/VideoAd';

export function PageWrapper({ icon: Icon, title, children }: { icon: typeof Info; title: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="gradient-green p-8 text-white text-center">
            <div className="inline-flex w-16 h-16 rounded-2xl bg-white/15 backdrop-blur items-center justify-center mb-4">
              <Icon className="w-8 h-8 text-white" />
            </div>
            <h1 className="font-urdu text-3xl font-bold">{title}</h1>
          </div>
          <div className="p-8">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function About() {
  const { schemes } = useContent();
  return (
    <PageWrapper icon={Info} title="ہمارے بارے میں">
      <div className="space-y-6 font-urdu text-gray-700 leading-loose text-right">
        <p>
          <strong className="text-green-800">پاکستان مالی امداد اسکیم</strong> ایک پلیٹ فارم ہے جو پاکستان میں غریب اور ضرورت مند خاندانوں کو مالی امداد فراہم کرنے کے لیے بنایا گیا ہے۔ ہمارا مقصد حکومتی اور نجی امدادی اسکیموں تک عام لوگوں کی رسائی کو آسان بنانا ہے۔
        </p>
        <p>
          سی ایم پنجاب مریم نواز کی Rs. 10,000 امداد مہم کے تحت، ہم مستحق خاندانوں کو براہ راست مالی مدد فراہم کر رہے ہیں۔ ہمارا نظام سادہ، محفوظ اور شفاف ہے۔
        </p>

        <div className="grid sm:grid-cols-3 gap-4 mt-8">
          {[
            { icon: Shield, title: 'محفوظ', desc: 'آپ کی معلومات خفیہ رہتی ہیں' },
            { icon: CheckCircle2, title: 'شفاف', desc: 'ہر درخواست کی حالت دیکھی جا سکتی ہے' },
            { icon: Info, title: 'آسان', desc: 'صرف چند معلومات درکار ہیں' },
          ].map((v, i) => (
            <div key={i} className="text-center p-4 rounded-2xl bg-green-50">
              <v.icon className="w-8 h-8 text-green-700 mx-auto mb-2" />
              <div className="font-bold text-sm text-gray-800">{v.title}</div>
              <div className="text-xs text-gray-500 mt-1">{v.desc}</div>
            </div>
          ))}
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mt-6">
          <p className="text-sm text-amber-800">
            <strong>اہم نوٹ:</strong> یہ ویب سائٹ عوامی معلومات اور امداد کے لیے ہے۔ ہم کبھی بھی CNIC کی تصویر، OTP، PIN یا پاس ورڈ نہیں مانگتے۔ دھوکہ دہی سے بچیں۔
          </p>
        </div>

        <div className="text-center pt-2">
          <VideoAdButton />
        </div>
      </div>
    </PageWrapper>
  );
}

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
    setName(''); setEmail(''); setMessage('');
    setTimeout(() => setSent(false), 4000);
  }

  return (
    <PageWrapper icon={Mail} title="رابطہ کریں">
      <div className="grid sm:grid-cols-2 gap-8">
        {/* Contact info */}
        <div className="space-y-4">
          <h3 className="font-urdu text-lg font-bold text-gray-900 mb-4">ہم سے رابطہ</h3>
          {[
            { icon: Phone, label: 'فون', value: '0800-00000' },
            { icon: Mail, label: 'ای میل', value: 'info@example.pk' },
            { icon: MapPin, label: 'پتہ', value: 'لاہور، پنجاب، پاکستان' },
          ].map((c, i) => (
            <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50">
              <div className="w-12 h-12 rounded-xl gradient-green-soft flex items-center justify-center flex-shrink-0">
                <c.icon className="w-6 h-6 text-green-700" />
              </div>
              <div>
                <div className="font-urdu text-xs text-gray-400">{c.label}</div>
                <div className="font-urdu font-bold text-gray-700" dir="ltr">{c.value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div>
          <form onSubmit={handleSubmit} className="space-y-4">
            {sent && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-3 flex items-center gap-2 animate-fade-in">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="font-urdu text-sm text-green-700">پیام بھیج دیا گیا۔ شکریہ!</span>
              </div>
            )}
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="آپ کا نام"
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 outline-none font-urdu text-sm"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ای میل"
              required
              dir="ltr"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 outline-none text-right text-sm"
            />
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="آپ کا پیام"
              required
              rows={4}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 outline-none font-urdu text-sm resize-none"
            />
            <button type="submit" className="btn-primary w-full py-3 rounded-xl font-urdu font-bold inline-flex items-center justify-center gap-2">
              <Send className="w-4 h-4" />
              بھیجیں
            </button>
          </form>
        </div>
      </div>
    </PageWrapper>
  );
}

export function Privacy() {
  const sections = [
    { title: 'معلومات کا جمع کرنا', body: 'ہم صرف آپ کا نام، موبائل نمبر اور ادائیگی کا طریقہ (JazzCash یا Easypaisa) جمع کرتے ہیں۔ ہم CNIC کی تصویر، OTP، PIN یا پاس ورڈ نہیں مانگتے۔' },
    { title: 'معلومات کا استعمال', body: 'آپ کی معلومات صرف امدادی مہم کے لیے استعمال ہوتی ہیں۔ ہم آپ کی معلومات کسی تیسری پارٹی کو فروخت یا شیئر نہیں کرتے۔' },
    { title: 'معلومات کی حفاظت', body: 'آپ کی معلومات محفوظ سرور پر رکھی جاتی ہیں۔ صرف اجازت شدہ ایڈمن ہی ان تک رسائی رکھتے ہیں۔' },
    { title: 'کوکیز', body: 'ہم ویب سائٹ کی کارکردگی بہتر بنانے کے لیے کوکیز استعمال کرتے ہیں۔ آپ اپنے براؤزر سے کوکیز بند کر سکتے ہیں۔' },
    { title: 'بچوں کی پرائیویسی', body: 'یہ سروس 18 سال سے زیادہ عمر کے افراد کے لیے ہے۔ ہم بچوں سے جان بوجھ کر معلومات نہیں جمع کرتے۔' },
    { title: 'تبدیلیاں', body: 'ہم وقتاً فوقتاً اس پالیسی میں تبدیلی کر سکتے ہیں۔ اہم تبدیلیوں کی اطلاعات ویب سائٹ پر شائع کی جائیں گی۔' },
  ];

  return (
    <PageWrapper icon={Lock} title="پرائیویسی پالیسی">
      <div className="space-y-6">
        {sections.map((s, i) => (
          <div key={i} className="border-b border-gray-100 pb-4 last:border-0">
            <h3 className="font-urdu text-lg font-bold text-green-800 mb-2 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg gradient-green-soft flex items-center justify-center text-sm font-bold text-green-700">{i + 1}</span>
              {s.title}
            </h3>
            <p className="font-urdu text-sm text-gray-600 leading-loose text-right pr-9">{s.body}</p>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
}

export function Terms() {
  const sections = [
    { title: 'سروس کا استعمال', body: 'اس ویب سائٹ کا استعمال صرف جائز امدادی مقاصد کے لیے ہے۔ غلط معلومات دینے پر درخواست مسترد کی جا سکتی ہے۔' },
    { title: 'درخواست کی تصدیق', body: 'تمام درخواستوں کی تصدیق ایڈمن کی جانب سے کی جاتی ہے۔ امداد کی تقسیم صرف مستحق افراد کو کی جائے گی۔' },
    { title: 'ادائیگی', body: 'ادائیگی JazzCash یا Easypaisa کے ذریعے کی جائے گی۔ ہم کسی بھی صورت میں OTP، PIN یا پاس ورڈ نہیں مانگتے۔' },
    { title: 'اشتراک', body: 'دوستوں کو بتانا رضاکارانہ ہے۔ امداد حاصل کرنے کے لیے اشتراک لازمی نہیں۔' },
    { title: 'ذمہ داری کی حد', body: 'ویب سائٹ کے استعمال سے پیدا ہونے والے کسی بھی نقصان کے لیے ہم ذمہ دار نہیں ہیں۔' },
    { title: 'قابل قانون', body: 'یہ شرائط پاکستان کے قوانین کے تابع ہیں۔ کسی بھی تنازعہ کے لیے پاکستانی عدالتیں مجاز ہوں گی۔' },
  ];

  return (
    <PageWrapper icon={FileText} title="شرائط و ضوابط">
      <div className="space-y-6">
        {sections.map((s, i) => (
          <div key={i} className="border-b border-gray-100 pb-4 last:border-0">
            <h3 className="font-urdu text-lg font-bold text-green-800 mb-2 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg gradient-green-soft flex items-center justify-center text-sm font-bold text-green-700">{i + 1}</span>
              {s.title}
            </h3>
            <p className="font-urdu text-sm text-gray-600 leading-loose text-right pr-9">{s.body}</p>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
}

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <PageWrapper icon={HelpCircle} title="اکثر پوچھے جانے والے سوالات">
      <div className="space-y-3">
        {faqs.map((f, i) => (
          <div key={i} className="border border-gray-100 rounded-2xl overflow-hidden">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between p-4 text-right hover:bg-gray-50 transition-colors"
            >
              <span className="font-urdu text-sm font-bold text-gray-800 flex-1">{f.q}</span>
              <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                open === i ? 'gradient-green text-white rotate-45' : 'bg-gray-100 text-gray-500'
              }`}>+</span>
            </button>
            {open === i && (
              <div className="px-4 pb-4 animate-fade-in">
                <p className="font-urdu text-sm text-gray-600 leading-loose text-right">{f.a}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 bg-green-50 rounded-2xl p-5 text-center">
        <AlertCircle className="w-8 h-8 text-green-700 mx-auto mb-2" />
        <p className="font-urdu text-sm text-gray-700">
          مزید سوالات کے لیے <a href="/contact" className="text-green-700 font-bold underline">رابطہ پیج</a> پر جائیں۔
        </p>
      </div>

      <div className="text-center mt-6">
        <VideoAdButton />
      </div>
    </PageWrapper>
  );
}
