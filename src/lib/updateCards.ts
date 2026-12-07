import type { SchemeGuide } from './schemeGuides';
import { schemeGuides } from './schemeGuides';

// Latest-schemes-and-updates cards, derived ONLY from the verified scheme
// guides already published on the site. No new schemes, deadlines, amounts,
// or eligibility claims are invented here.
export interface UpdateCard {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  dateUr: string;
  sourceLabel: string;
  sourceUrl: string;
  guideSlug?: string;
}

const CARD_IMAGES = {
  bisp: 'https://images.pexels.com/photos/15817294/pexels-photo-15817294.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  punjab: 'https://images.pexels.com/photos/11717581/pexels-photo-11717581.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  education: 'https://images.pexels.com/photos/40666143/pexels-photo-40666143.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  health: 'https://images.pexels.com/photos/6129444/pexels-photo-6129444.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  women: 'https://images.pexels.com/photos/11581663/pexels-photo-11581663.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  mobile: 'https://images.pexels.com/photos/40027856/pexels-photo-40027856.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

export const updateCards: UpdateCard[] = [
  {
    id: 'bisp-overview',
    title: 'بے نظیر انکم سپورٹ پروگرام — اہلیت اور تصدیق',
    description:
      'BISP کی اہلیت کا فیصلہ NSER سروے اور ویلفیئر اسکور کی بنیاد پر ہوتا ہے۔ اہلیت، دستاویزات اور تصدیق کے طریقے کی مکمل معلومات دیکھیں۔',
    imageUrl: CARD_IMAGES.bisp,
    imageAlt: 'اسلام آباد، پاکستان',
    dateUr: 'اپ ڈیٹ: دسمبر 2026',
    sourceLabel: 'bisp.gov.pk',
    sourceUrl: 'https://www.bisp.gov.pk',
    guideSlug: 'bisp',
  },
  {
    id: 'bisp-updates',
    title: 'BISP آفیشل اعلانات کہاں دیکھیں',
    description:
      'تازہ ترین اعلانات، رجسٹریشن کی تاریخیں اور ادائیگی کی تفصیلات BISP کی آفیشل ویب سائٹ پر شائع ہوتی ہیں۔ صرف آفیشل ذرائع پر بھروسہ کریں۔',
    imageUrl: CARD_IMAGES.mobile,
    imageAlt: 'موبائل استعمال کرتا نوجوان',
    dateUr: 'اپ ڈیٹ: دسمبر 2026',
    sourceLabel: 'bisp.gov.pk',
    sourceUrl: 'https://www.bisp.gov.pk',
    guideSlug: 'bisp',
  },
  {
    id: 'punjab-overview',
    title: 'پنجاب مالی امداد اسکیمیں — جانچ کا طریقہ',
    description:
      'پنجاب حکومت مختلف محکموں کے تحت امدادی اسکیمیں چلاتی ہے۔ ہر اسکیم کی شرائط اس کے آفیشل اعلان میں دیکھیں اور صرف سرکاری پورٹل پر درخواست دیں۔',
    imageUrl: CARD_IMAGES.punjab,
    imageAlt: 'پنجاب کے کھیت، پاکستان',
    dateUr: 'اپ ڈیٹ: دسمبر 2026',
    sourceLabel: 'punjab.gov.pk',
    sourceUrl: 'https://punjab.gov.pk',
    guideSlug: 'punjab-financial-assistance',
  },
  {
    id: 'punjab-rs10000',
    title: 'Rs. 10,000 امداد مہم — آفیشل تصدیق',
    description:
      'سی ایم پنجاب کی Rs. 10,000 امداد مہم کی شرائط اور ادائیگی کی تفصیلات پنجاب حکومت کے آفیشل اعلانات سے تصدیق کریں۔ اس ویب سائٹ پر درخواست کے بعد تصدیق ایڈمن کرتا ہے۔',
    imageUrl: CARD_IMAGES.punjab,
    imageAlt: 'پنجاب کے کھیت، پاکستان',
    dateUr: 'اپ ڈیٹ: دسمبر 2026',
    sourceLabel: 'punjab.gov.pk',
    sourceUrl: 'https://punjab.gov.pk',
    guideSlug: 'punjab-financial-assistance',
  },
  {
    id: 'documents-guide',
    title: 'درخواست کے لیے درکار دستاویزات',
    description:
      'عام طور پر درست CNIC، رہائش کا ثبوت، فعال موبائل نمبر اور اسکیم کے مطابق اضافی دستاویزات درکار ہوتی ہیں۔ ہر اسکیم کی مکمل فہرست گائیڈ میں دیکھیں۔',
    imageUrl: CARD_IMAGES.education,
    imageAlt: 'پاکستان میں تعلیمی ماحول',
    dateUr: 'اپ ڈیٹ: دسمبر 2026',
    sourceLabel: 'punjab.gov.pk',
    sourceUrl: 'https://punjab.gov.pk',
    guideSlug: 'punjab-financial-assistance',
  },
  {
    id: 'safety-otp',
    title: 'دھوکہ دہی سے بچیں — OTP اور PIN کبھی نہ بتائیں',
    description:
      'کوئی بھی جائز سرکاری اسکیم آپ سے OTP، PIN یا پاس ورڈ نہیں مانگتی۔ امداد کی تصدیق ہمیشہ آفیشل ویب سائٹ یا دفتر سے کریں۔',
    imageUrl: CARD_IMAGES.mobile,
    imageAlt: 'موبائل استعمال کرتا صارف',
    dateUr: 'اپ ڈیٹ: دسمبر 2026',
    sourceLabel: 'bisp.gov.pk',
    sourceUrl: 'https://www.bisp.gov.pk',
    guideSlug: 'bisp',
  },
  {
    id: 'health-schemes',
    title: 'صحت اور علاج سے متعلق اسکیمیں',
    description:
      'صحت کے شعبے کی اسکیموں کی اہلیت اور طریقہ کار صرف متعلقہ محکمے کے آفیشل اعلان سے دیکھیں۔ آفیشل ذرائع کے روابط گائیڈ میں موجود ہیں۔',
    imageUrl: CARD_IMAGES.health,
    imageAlt: 'صحت کی سہولت میں ڈاکٹر اور مریض',
    dateUr: 'اپ ڈیٹ: دسمبر 2026',
    sourceLabel: 'punjab.gov.pk',
    sourceUrl: 'https://punjab.gov.pk',
  },
  {
    id: 'women-schemes',
    title: 'خواتین کے لیے ہنر اور روزگار پروگرام',
    description:
      'خواتین کے لیے ہنر آرٹھیری اور روزگار کے پروگراموں کی تفصیلات پنجاب حکومت کی آفیشل ویب سائٹ پر شائع ہوتی ہیں۔ اہلیت کی شرائط آفیشل اعلان میں دیکھیں۔',
    imageUrl: CARD_IMAGES.women,
    imageAlt: 'خواتین کی ورکشاپ',
    dateUr: 'اپ ڈیٹ: دسمبر 2026',
    sourceLabel: 'punjab.gov.pk',
    sourceUrl: 'https://punjab.gov.pk',
  },
  {
    id: 'education-schemes',
    title: 'تعلیم سے متعلق اسکیموں کی معلومات',
    description:
      'تعلیمی اسکیموں (سٹیپن، اسکالرشپ وغیرہ) کی اہلیت، آخری تاریخیں اور درخواست کا طریقہ صرف آفیشل ذرائع سے تصدیق کریں۔',
    imageUrl: CARD_IMAGES.education,
    imageAlt: 'پاکستان میں اسکول کی کلاس',
    dateUr: 'اپ ڈیٹ: دسمبر 2026',
    sourceLabel: 'punjab.gov.pk',
    sourceUrl: 'https://punjab.gov.pk',
  },
  {
    id: 'apply-guide',
    title: 'درخواست کا صحیح طریقہ — مرحلہ وار',
    description:
      'آفیشل پورٹل یا مقررہ دفتر میں درخواست دیں، رسید یا درخواست نمبر محفوظ رکھیں، اور حالت صرف سرکاری ذرائع سے چیک کریں۔',
    imageUrl: CARD_IMAGES.bisp,
    imageAlt: 'اسلام آباد، پاکستان',
    dateUr: 'اپ ڈیٹ: دسمبر 2026',
    sourceLabel: 'bisp.gov.pk',
    sourceUrl: 'https://www.bisp.gov.pk',
    guideSlug: 'bisp',
  },
];

export function getGuide(slug?: string): SchemeGuide | undefined {
  if (!slug) return undefined;
  return schemeGuides.find((g) => g.slug === slug);
}
