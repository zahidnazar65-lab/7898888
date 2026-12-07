import { useEffect, useState } from 'react';
import {
  Wallet, CheckCircle2, ArrowLeft, Users, TrendingUp,
  GraduationCap, HeartPulse, Briefcase, Newspaper,
  ShieldCheck, BadgeCheck, Clock, ChevronLeft, MessageCircle
} from 'lucide-react';
import { useContent } from '@/lib/content';
import { navigate } from '@/lib/router';
import { VideoAdButton } from '@/components/VideoAd';
import type { Scheme } from '@/lib/supabase';

const categoryIcons: Record<string, typeof Wallet> = {
  assistance: Wallet,
  education: GraduationCap,
  health: HeartPulse,
  women: Briefcase,
};

const categoryLabels: Record<string, string> = {
  assistance: 'مالی امداد',
  education: 'تعلیم',
  health: 'صحت',
  women: 'خواتین',
};

function Hero() {
  return (
    <section className="relative gradient-green text-white overflow-hidden hero-pattern">
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-300/10 rounded-full translate-y-1/3" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="text-center lg:text-right animate-fade-up">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur rounded-full px-4 py-1.5 mb-6 border border-white/20">
              <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse" />
              <span className="font-urdu text-sm font-medium">مہم جاری ہے</span>
            </div>

            <h1 className="font-urdu text-4xl sm:text-5xl lg:text-6xl font-bold leading-snug mb-6">
              پاکستان مالی امداد اسکیم
            </h1>

            <p className="font-urdu text-xl text-green-100 leading-loose mb-4">
              سی ایم مریم نواز کی Rs. 10,000 امداد مہم
            </p>

            <p className="font-urdu text-base text-green-200 leading-loose mb-8 max-w-lg mx-auto lg:mr-0 lg:ml-auto">
              مستحق خاندانوں کو براہ راست مالی مدد۔ صرف اپنا نام، موبائل نمبر اور ادائیگی کا طریقہ درج کریں۔ کوئی CNIC تصویر، OTP یا PIN کی ضرورت نہیں۔
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => navigate('/apply')}
                className="btn-primary px-8 py-3.5 rounded-xl font-urdu text-base font-bold shadow-lg animate-pulse-green"
              >
                ابھی درخواست دیں
              </button>
              <button
                onClick={() => navigate('/status')}
                className="px-8 py-3.5 rounded-xl font-urdu text-base font-bold bg-white/15 backdrop-blur border border-white/25 hover:bg-white/25 transition-all"
              >
                درخواست کی حالت چیک کریں
              </button>
            </div>
          </div>

          {/* Card */}
          <div className="animate-scale-in delay-200">
            <div className="bg-white rounded-3xl p-8 shadow-2xl max-w-md mx-auto">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl gradient-green-soft mb-4">
                  <Wallet className="w-10 h-10 text-green-700" />
                </div>
                <h3 className="font-urdu text-2xl font-bold text-gray-900 mb-2">
                  Rs. 10,000 امداد
                </h3>
                <p className="font-urdu text-sm text-gray-500 mb-6">
                  سی ایم مریم نواز کی جانب سے
                </p>

                <div className="space-y-3 text-right">
                  {[
                    'پنجاب کا مستقل رہائشی',
                    'ماہانہ آمدنی Rs. 40,000 سے کم',
                    'CNIC کا حامل',
                    'سرکاری ملازم نہ ہو',
                  ].map((c, i) => (
                    <div key={i} className="flex items-center gap-3 bg-green-50 rounded-xl p-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="font-urdu text-sm text-gray-700">{c}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => navigate('/apply')}
                  className="btn-primary w-full mt-6 py-3 rounded-xl font-urdu text-base font-bold"
                >
                  فوراً درخواست دیں
                  <ArrowLeft className="inline w-4 h-4 mr-2" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <svg className="absolute bottom-0 w-full" viewBox="0 0 1440 60" preserveAspectRatio="none" style={{ height: '40px' }}>
        <path fill="#f7faf8" d="M0,30 C360,60 720,0 1080,30 C1260,45 1380,20 1440,30 L1440,60 L0,60 Z" />
      </svg>
    </section>
  );
}

function StatsBar() {
  const stats = [
    { icon: Users, value: '50,000+', label: 'درخواستیں موصول', labelEn: 'Applications' },
    { icon: BadgeCheck, value: '25,000+', label: 'منظور شدہ', labelEn: 'Approved' },
    { icon: Wallet, value: 'Rs. 2.5B', label: 'تقسیم شدہ', labelEn: 'Distributed' },
    { icon: Clock, value: '24 گھنٹے', label: 'جواب کا وقت', labelEn: 'Response Time' },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-5 shadow-lg card-hover animate-fade-up"
            style={{ animationDelay: `${i * 0.1}s`, opacity: 0 }}
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl gradient-green-soft flex items-center justify-center flex-shrink-0">
                <s.icon className="w-6 h-6 text-green-700" />
              </div>
              <div>
                <div className="text-xl font-bold text-gray-900" dir="ltr">{s.value}</div>
                <div className="font-urdu text-xs text-gray-500">{s.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function FeaturedCampaign({ scheme }: { scheme: Scheme | null }) {
  if (!scheme) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-green-100 rounded-full px-4 py-1.5 mb-4">
          <BadgeCheck className="w-4 h-4 text-green-700" />
          <span className="font-urdu text-sm font-semibold text-green-800">خصوصی مہم</span>
        </div>
        <h2 className="font-urdu text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
          {scheme.title_ur || scheme.title}
        </h2>
        <p className="font-urdu text-base text-gray-500 max-w-2xl mx-auto leading-loose">
          {scheme.description_ur || scheme.description}
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-stretch">
        {/* Amount Card */}
        <div className="gradient-green rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-48 h-48 bg-white/10 rounded-full -translate-y-1/2 -translate-x-1/2" />
          <div className="relative">
            <div className="text-sm text-green-200 mb-2 font-urdu">امدادی رقم</div>
            <div className="text-5xl font-bold mb-6" dir="ltr">{scheme.amount || 'Rs. 10,000'}</div>

            <div className="space-y-2 mb-6">
              <div className="font-urdu text-sm font-bold text-green-100 mb-3">اہلیت کے شرائط:</div>
              {(scheme.eligibility_ur || scheme.eligibility).split('،').map((c, i) => (
                <div key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-300 flex-shrink-0 mt-1" />
                  <span className="font-urdu text-sm text-green-50">{c.trim()}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => navigate('/apply')}
              className="bg-white text-green-800 px-6 py-3 rounded-xl font-urdu font-bold hover:bg-green-50 transition-all inline-flex items-center gap-2"
            >
              درخواست دیں
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* How it works */}
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-green-50">
          <h3 className="font-urdu text-xl font-bold text-gray-900 mb-6">طریقہ کار</h3>
          <div className="space-y-5">
            {[
              { step: '1', title: 'فارم بھریں', desc: 'اپنا نام، موبائل نمبر اور ادائیگی کا طریقہ منتخب کریں', icon: CheckCircle2 },
              { step: '2', title: 'تصدیق کا انتظار کریں', desc: 'ایڈمن آپ کی درخواست کی تصدیق کرے گا', icon: ShieldCheck },
              { step: '3', title: 'ادائیگی وصول کریں', desc: 'JazzCash یا Easypaisa کے ذریعے ادائیگی موصول ہوگی', icon: Wallet },
            ].map((s, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-xl gradient-green-soft flex items-center justify-center relative">
                    <s.icon className="w-5 h-5 text-green-700" />
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-green-700 text-white text-xs rounded-full flex items-center justify-center font-bold">
                      {s.step}
                    </span>
                  </div>
                </div>
                <div>
                  <div className="font-urdu font-bold text-gray-900">{s.title}</div>
                  <div className="font-urdu text-sm text-gray-500 mt-1">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-4">
            <p className="font-urdu text-sm text-amber-800 leading-loose">
              <strong>اہم 信息:</strong> ہم CNIC کی تصویر، OTP، PIN یا پاس ورڈ نہیں مانگتے۔ دھوکہ دہی سے بچیں اور صرف اس ویب سائٹ پر درخواست دیں۔
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function SchemesGrid({ schemes }: { schemes: Scheme[] }) {
  if (schemes.length === 0) return null;

  return (
    <section id="schemes" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-12">
        <h2 className="font-urdu text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
          تمام اسکیموں
        </h2>
        <p className="font-urdu text-base text-gray-500">
          اپنے لیے مناسب اسکیم منتخب کریں اور درخواست دیں
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {schemes.map((scheme, i) => {
          const Icon = categoryIcons[scheme.category] || Wallet;
          return (
            <div
              key={scheme.id}
              className="bg-white rounded-2xl overflow-hidden shadow-md card-hover animate-fade-up border border-gray-50"
              style={{ animationDelay: `${i * 0.1}s`, opacity: 0 }}
            >
              {/* Top color band */}
              <div className="h-2 gradient-green" />

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 rounded-xl gradient-green-soft flex items-center justify-center">
                    <Icon className="w-7 h-7 text-green-700" />
                  </div>
                  <span className="bg-green-50 text-green-700 font-urdu text-xs px-3 py-1 rounded-full font-medium">
                    {categoryLabels[scheme.category] || scheme.category}
                  </span>
                </div>

                <h3 className="font-urdu text-lg font-bold text-gray-900 mb-2 leading-snug">
                  {scheme.title_ur || scheme.title}
                </h3>

                <p className="font-urdu text-sm text-gray-500 leading-relaxed mb-4 line-clamp-3">
                  {scheme.description_ur || scheme.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                  <div>
                    <div className="text-xs text-gray-400 font-urdu">رقم</div>
                    <div className="font-bold text-green-700" dir="ltr">{scheme.amount || '—'}</div>
                  </div>
                  <button
                    onClick={() => navigate('/apply')}
                    className="btn-primary px-4 py-2 rounded-lg font-urdu text-sm font-bold inline-flex items-center gap-1.5"
                  >
                    درخواست
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function NewsSection() {
  const { news } = useContent();

  if (news.length === 0) return null;

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-12 h-12 rounded-xl gradient-green-soft flex items-center justify-center">
            <Newspaper className="w-6 h-6 text-green-700" />
          </div>
          <div>
            <h2 className="font-urdu text-2xl sm:text-3xl font-bold text-gray-900">تازہ خبریں</h2>
            <p className="font-urdu text-sm text-gray-500">مزید پڑھنے کے لیے کلک کریں</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.slice(0, 6).map((item, i) => (
            <article
              key={item.id}
              className="bg-gradient-to-br from-gray-50 to-green-50/30 rounded-2xl p-6 border border-gray-100 card-hover animate-fade-up"
              style={{ animationDelay: `${i * 0.1}s`, opacity: 0 }}
            >
              <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                <Clock className="w-3.5 h-3.5" />
                <span dir="ltr">{new Date(item.created_at).toLocaleDateString('ur-PK')}</span>
              </div>
              <h3 className="font-urdu text-lg font-bold text-gray-900 mb-3 leading-snug">
                {item.title_ur || item.title}
              </h3>
              <p className="font-urdu text-sm text-gray-500 leading-relaxed line-clamp-4">
                {item.body_ur || item.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhatsAppChannel() {
  const channelUrl = 'https://whatsapp.com/channel/0029Vb8oELL7z4kWabssXM38';

  function openChannel() {
    window.open(channelUrl, '_blank');
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="bg-white rounded-3xl shadow-xl border border-green-100 overflow-hidden">
        <div className="grid md:grid-cols-[auto_1fr_auto] items-center gap-6 p-6 sm:p-8">
          {/* Icon */}
          <div className="w-16 h-16 rounded-2xl bg-[#25D366]/10 flex items-center justify-center flex-shrink-0 mx-auto md:mx-0">
            <MessageCircle className="w-8 h-8 text-[#25D366]" />
          </div>

          {/* Message */}
          <div className="text-center md:text-right">
            <h3 className="font-urdu text-lg sm:text-xl font-bold text-gray-900 mb-2">
              WhatsApp چینل
            </h3>
            <p className="font-urdu text-sm sm:text-base text-gray-600 leading-loose">
              مزید معلومات کے لیے اور اسی طرح کی نئی اپڈیٹس حاصل کرنے کے لیے ہمارا WhatsApp چینل فالو کریں۔
            </p>
          </div>

          {/* Button */}
          <button
            onClick={openChannel}
            className="bg-[#25D366] text-white px-6 py-3.5 rounded-xl font-urdu font-bold text-sm sm:text-base hover:bg-[#1da851] transition-all inline-flex items-center justify-center gap-2 shadow-md flex-shrink-0"
          >
            <MessageCircle className="w-5 h-5" />
            ہمارا WhatsApp چینل فالو کریں
          </button>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="gradient-green rounded-3xl p-10 lg:p-16 text-white text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-green-300/10 rounded-full translate-y-1/3" />

        <div className="relative">
          <TrendingUp className="w-12 h-12 mx-auto mb-4 text-green-200" />
          <h2 className="font-urdu text-3xl font-bold mb-4">آج ہی درخواست دیں</h2>
          <p className="font-urdu text-lg text-green-100 mb-8 max-w-xl mx-auto leading-loose">
            Rs. 10,000 کی مالی امداد حاصل کرنے کے لیے ابھی آن لائن درخواست دیں۔ عمل سادہ اور محفوظ ہے۔
          </p>
          <button
            onClick={() => navigate('/apply')}
            className="bg-white text-green-800 px-10 py-4 rounded-xl font-urdu text-lg font-bold hover:bg-green-50 transition-all shadow-xl inline-flex items-center gap-2"
          >
            درخواست شروع کریں
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="mt-6 flex flex-col items-center gap-2">
            <VideoAdButton className="!bg-white/15 !border-white/25 !text-white hover:!bg-white/25 hover:!border-white/40" />
            <p className="font-urdu text-xs text-green-200">
              اختیاری — ویڈیو اشتہار دیکھنا لازمی نہیں
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { schemes, loading } = useContent();
  const [featured, setFeatured] = useState<Scheme | null>(null);

  useEffect(() => {
    setFeatured(schemes.find((s) => s.is_featured) || schemes[0] || null);
  }, [schemes]);

  return (
    <div>
      <Hero />
      <StatsBar />
      <FeaturedCampaign scheme={featured} />
      {!loading && schemes.length > 0 && <SchemesGrid schemes={schemes} />}
      <NewsSection />
      <WhatsAppChannel />
      <CTASection />
    </div>
  );
}
