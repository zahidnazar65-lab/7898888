// New government schemes listing — 10 cards. Descriptions are general,
// non-committal Urdu summaries; no amounts, deadlines or eligibility
// claims are invented. Statuses are marked honestly per card.
export type SchemeStatus = 'active' | 'closed' | 'planned' | 'awaiting';

export interface GovScheme {
  id: string;
  title: string;
  description: string;
  eligibility: string;
  status: SchemeStatus;
  statusLabel: string;
  category: 'farmers' | 'solar' | 'financial' | 'housing';
  imageUrl: string;
  imageAlt: string;
}

export const govSchemes: GovScheme[] = [
  {
    id: 'kisan-card-phase-2',
    title: 'وزیراعلیٰ پنجاب کسان کارڈ فیز II',
    description:
      'پنجاب حکومت کا کسان کارڈ پروگرام کسانوں کو زرعی ادھار اور سپلائی ان پٹس تک رسائی فراہم کرتا ہے۔ فیز II کی تفصیلات سرکاری اعلان سے تصدیق کریں۔',
    eligibility: 'پنجاب کے چھوٹے اور متوسط کسان جو زرعی زمین رکھتے ہوں',
    status: 'active',
    statusLabel: 'فعال',
    category: 'farmers',
    imageUrl:
      'https://images.pexels.com/photos/11717581/pexels-photo-11717581.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'پنجاب میں کسان کھیت جوت رہا ہے',
  },
  {
    id: 'green-tractor-low-power-4',
    title: 'پنجاب گرین ٹریکٹر پروگرام — لو پاور فیز IV',
    description:
      'لو پاور ٹریکٹروں کی سبسڈی کے تحت چھوٹے کسانوں کو جدید زرعی مشینری فراہم کرنے کا پروگرام۔ فیز IV کی رجسٹریشن کی تصدیق سرکاری ذرائع سے کریں۔',
    eligibility: 'پنجاب کے چھوٹے کسان جو اپنی کاشت کی زمین رکھتے ہوں',
    status: 'awaiting',
    statusLabel: 'انتظارِ اعلان',
    category: 'farmers',
    imageUrl:
      'https://images.pexels.com/photos/7410730/pexels-photo-7410730.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'پنجاب کے کھیت میں ٹریکٹر',
  },
  {
    id: 'green-tractor-high-power-5',
    title: 'پنجاب گرین ٹریکٹر پروگرام — ہائی پاور فیز V',
    description:
      'بڑے کسانوں کے لیے ہائی پاور ٹریکٹروں کی فنانسنگ سہولت۔ فیز V کی شرائط اور رجسٹریشن کے لیے سرکاری اعلان کا انتظار کریں۔',
    eligibility: 'پنجاب کے وہ کسان جو بڑے رقبے پر کاشت کرتے ہوں',
    status: 'awaiting',
    statusLabel: 'انتظارِ اعلان',
    category: 'farmers',
    imageUrl:
      'https://images.pexels.com/photos/33786991/pexels-photo-33786991.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'جدید زرعی مشینری کھیت میں کام کرتی ہوئی',
  },
  {
    id: 'work-for-punjab-internship-2',
    title: 'ورک فار پنجاب — ایگریکلچر انٹرن شپ فیز II',
    description:
      'زرعی شعبے میں نوجوانوں کے لیے عملی تربیت اور انٹرن شپ پروگرام۔ فیز II کی رجسٹریشن کی تصدیق سرکاری ویب سائٹ سے کریں۔',
    eligibility: 'زرعی تعلیم رکھنے والے پنجاب کے نوجوان',
    status: 'awaiting',
    statusLabel: 'انتظارِ اعلان',
    category: 'farmers',
    imageUrl:
      'https://images.pexels.com/photos/36793945/pexels-photo-36793945.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'زرعی میدان میں نوجوان کام کرتے ہوئے',
  },
  {
    id: 'hi-tech-farm-machinery',
    title: 'پنجاب ہائی ٹیک فارم مشینری فنانسنگ پروگرام',
    description:
      'جدید اور ہائی ٹیک زرعی مشینری خریدنے کے لیے آسان فنانسنگ سہولت۔ شرائط اور رجسٹریشن کی تفصیلات سرکاری اعلان کے مطابق دیکھیں۔',
    eligibility: 'پنجاب کے وہ کسان جو مشینری خریدنے کی اہلیت رکھتے ہوں',
    status: 'awaiting',
    statusLabel: 'انتظارِ اعلان',
    category: 'farmers',
    imageUrl:
      'https://images.pexels.com/photos/12982187/pexels-photo-12982187.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'گندم کے کھیت میں کمبائن ہارویسٹر',
  },
  {
    id: 'water-efficient-agriculture',
    title: 'پنجاب واٹر ایفیشنٹ ایگریکلچر پروگرام',
    description:
      'پانی کی بچت کو یقینی بنانے کے لیے جدید آبپاشی نظام (ڈرپ اور اسپرنکلر) لگانے پر سبسڈی۔ رجسٹریشن کی حالت سرکاری ذرائع سے تصدیق کریں۔',
    eligibility: 'پنجاب کے وہ کسان جو جدید آبپاشی نظام لگانا چاہتے ہوں',
    status: 'awaiting',
    statusLabel: 'انتظارِ اعلان',
    category: 'solar',
    imageUrl:
      'https://images.pexels.com/photos/10606633/pexels-photo-10606633.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'کھیت میں ڈرپ آبپاشی نظام',
  },
  {
    id: 'thall-agriculture-transform',
    title: 'تھل ایگریکلچر ٹرانسفارمیشن پروگرام',
    description:
      'تھل کے خشک علاقوں میں زرعی پیداوار بڑھانے کے لیے خاص پروگرام۔ تفصیلات اور رجسٹریشن کی تصدیق سرکاری اعلان سے کریں۔',
    eligibility: 'تھل کے علاقے کے وہ کسان جو اس پروگرام میں شامل ہونا چاہیں',
    status: 'awaiting',
    statusLabel: 'انتظارِ اعلان',
    category: 'farmers',
    imageUrl:
      'https://images.pexels.com/photos/7891849/pexels-photo-7891849.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'سنہری گندم کا کھیت',
  },
  {
    id: 'pothohar-agri-transform',
    title: 'پوٹھوہار زرعی تبدیلی پروگرام',
    description:
      'پوٹھوہار کے علاقے میں زرعی ترقی کے لیے خاص اقدامات۔ شرائط، اہلیت اور رجسٹریشن کی تفصیلات سرکاری ذرائع سے تصدیق کریں۔',
    eligibility: 'پوٹھوہار کے علاقے کے وہ کسان جو اس پروگرام میں شامل ہونا چاہیں',
    status: 'awaiting',
    statusLabel: 'انتظارِ اعلان',
    category: 'farmers',
    imageUrl:
      'https://images.pexels.com/photos/35778511/pexels-photo-35778511.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'پوٹھوہار کے دیہی علاقے میں زرعی سرگرمی',
  },
  {
    id: 'apna-ghar-housing',
    title: 'وزیراعظم اپنا گھر پروگرام — گھر ہو تو اپنا',
    description:
      'اپنا گھر بنانے یا خریدنے کے لیے آسان قسطوں پر فنانسنگ سہولت۔ رجسٹریشن کی حالت اور شرائط سرکاری بینک ذرائع سے تصدیق کریں۔',
    eligibility: 'وہ پاکستانی شہری جو اپنا گھر بنانا یا خریدنا چاہتے ہوں',
    status: 'awaiting',
    statusLabel: 'انتظارِ اعلان',
    category: 'housing',
    imageUrl:
      'https://images.pexels.com/photos/39151690/pexels-photo-39151690.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'تعمیر کے مرحلے میں نئے رہائشی مکان',
  },
  {
    id: 'bisp-program',
    title: 'بینظیر انکم سپورٹ پروگرام (BISP)',
    description:
      'وفاقی حکومت کا سماجی تحفظ پروگرام جو مستحق خاندانوں کو نقد امداد فراہم کرتا ہے۔ اہلیت کا فیصلہ NSER سروے اور ویلفیئر اسکور پر ہوتا ہے۔',
    eligibility: 'NSER سروے میں شامل اور ویلفیئر اسکور کے لحاظ سے مستحق خاندان',
    status: 'active',
    statusLabel: 'فعال',
    category: 'financial',
    imageUrl:
      'https://images.pexels.com/photos/6646880/pexels-photo-6646880.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'امدادی اشیاء پہنچانے والے رضاکار',
  },
];

export const schemeCategories: { key: string; label: string }[] = [
  { key: 'all', label: 'تمام اسکیمیں' },
  { key: 'farmers', label: 'کسان' },
  { key: 'solar', label: 'سولر' },
  { key: 'financial', label: 'مالی معاونت' },
  { key: 'housing', label: 'رہائش' },
];
