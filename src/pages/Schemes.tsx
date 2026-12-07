import { CheckCircle2, ChevronLeft, ExternalLink, Info, Landmark, ListChecks, Bell, FileText } from 'lucide-react';
import { navigate } from '@/lib/router';
import { schemeGuides, type SchemeGuide } from '@/lib/schemeGuides';
import { PageWrapper } from '@/pages/InfoPages';
import { VideoAdButton } from '@/components/VideoAd';

function InternalLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a
      href={href}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        navigate(href);
      }}
    >
      {children}
    </a>
  );
}

function IndependentNotice() {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3 items-start">
      <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
      <p className="font-urdu text-sm text-amber-800 leading-loose text-right">
        یہ ایک آزاد معلوماتی پلیٹ فارم ہے اور حکومت پاکستان یا کسی صوبائی حکومت کی آفیشل ویب سائٹ نہیں ہے۔ یہاں دی گئی معلومات کسی اسکیم، ادائیگی یا درخواست کی سرکاری منظوری کا دعویٰ نہیں کرتیں۔ ہمیشہ آفیشل ذرائع سے تصدیق کریں۔
      </p>
    </div>
  );
}

function Section({ icon: Icon, title, children }: { icon: typeof Info; title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="font-urdu text-xl font-bold text-green-800 flex items-center gap-2">
        <Icon className="w-5 h-5 text-green-700" />
        {title}
      </h2>
      {children}
    </section>
  );
}

function BulletList({ items, ordered = false }: { items: string[]; ordered?: boolean }) {
  const ListTag = ordered ? 'ol' : 'ul';
  return (
    <ListTag className={`space-y-3 font-urdu text-sm text-gray-700 leading-loose text-right ${ordered ? 'list-decimal' : 'list-disc'} pr-5`}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ListTag>
  );
}

export function SchemesIndex() {
  return (
    <PageWrapper icon={Landmark} title="پاکستان کی حکومتی اسکیمیں">
      <div className="space-y-8 font-urdu text-gray-700 leading-loose text-right">
        <p>
          پاکستان اور پنجاب کی مالی امداد اسکیموں کی اہلیت، درکار دستاویزات، درخواست کے مراحل اور آفیشل ذرائع کی معلومات ایک جگہ۔ ہر گائیڈ آفیشل ویب سائٹس کی طرف رہنمائی کرتی ہے۔
        </p>

        <div className="space-y-4">
          {schemeGuides.map((guide) => (
            <article key={guide.slug} className="border border-green-100 rounded-2xl p-6 bg-white hover:shadow-md transition-shadow">
              <h2 className="font-urdu text-lg font-bold text-gray-900 mb-2">{guide.titleUr}</h2>
              <p className="font-urdu text-sm text-gray-600 mb-4">{guide.summary}</p>
              <InternalLink
                href={`/schemes/${guide.slug}`}
                className="inline-flex items-center gap-1.5 text-green-700 font-bold text-sm hover:underline"
              >
                مکمل گائیڈ پڑھیں
                <ChevronLeft className="w-4 h-4" />
              </InternalLink>
            </article>
          ))}
        </div>

        <IndependentNotice />

        <div className="text-center pt-2">
          <VideoAdButton />
        </div>
      </div>
    </PageWrapper>
  );
}

export function SchemeGuidePage({ guide }: { guide: SchemeGuide }) {
  return (
    <PageWrapper icon={Landmark} title={guide.titleUr}>
      <div className="space-y-10 font-urdu text-gray-700 leading-loose text-right">
        <nav aria-label="breadcrumb" className="text-sm text-gray-500 flex flex-wrap gap-2 items-center justify-end">
          <InternalLink href="/" className="hover:text-green-700">صفحہ اول</InternalLink>
          <span>/</span>
          <InternalLink href="/schemes" className="hover:text-green-700">حکومتی اسکیمیں</InternalLink>
          <span>/</span>
          <span className="text-gray-800 font-bold">{guide.titleUr}</span>
        </nav>

        <div className="space-y-4">
          <p className="text-base">{guide.summary}</p>
          {guide.overview.map((p) => (
            <p key={p} className="text-sm text-gray-600">{p}</p>
          ))}
        </div>

        <Section icon={CheckCircle2} title="اہلیت">
          <BulletList items={guide.eligibility} />
        </Section>

        <Section icon={FileText} title="درکار دستاویزات">
          <BulletList items={guide.documents} />
        </Section>

        <Section icon={ListChecks} title="درخواست کا طریقہ کار">
          <BulletList items={guide.applicationSteps} ordered />
        </Section>

        <Section icon={Bell} title="تازہ ترین اپڈیٹس">
          <div className="space-y-4">
            {guide.updates.map((u) => (
              <div key={u.title} className="bg-gray-50 rounded-2xl p-5">
                <h3 className="font-urdu text-base font-bold text-gray-900 mb-2">{u.title}</h3>
                <p className="text-sm text-gray-600">{u.body}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section icon={ExternalLink} title="آفیشل ذرائع">
          <ul className="space-y-3">
            {guide.officialLinks.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-green-700 font-bold text-sm hover:underline"
                  dir="ltr"
                >
                  <ExternalLink className="w-4 h-4" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </Section>

        <IndependentNotice />

        <div className="text-center pt-2">
          <VideoAdButton />
        </div>
      </div>
    </PageWrapper>
  );
}
