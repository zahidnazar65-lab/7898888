import { ExternalLink, CalendarDays, ShieldCheck } from 'lucide-react';
import { useContent } from '@/lib/content';
import { navigate } from '@/lib/router';
import { updateCards, getGuide } from '@/lib/updateCards';
import { VideoAdButton } from '@/components/VideoAd';

export default function LatestUpdates() {
  const { news } = useContent();

  // Combine verified DB news (if any) with the static verified update cards.
  const dbCards = news.slice(0, 10).map((n) => ({
    id: n.id,
    title: n.title_ur || n.title,
    description: n.body_ur || n.body,
    imageUrl: n.image_url || '',
    imageAlt: n.title_ur || n.title,
    dateUr: new Date(n.created_at).toLocaleDateString('ur-PK'),
    sourceLabel: 'punjab.gov.pk',
    sourceUrl: 'https://punjab.gov.pk',
    guideSlug: undefined as string | undefined,
  }));

  const cards = [...dbCards, ...updateCards].slice(0, 10);

  if (cards.length === 0) return null;

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-green-100 rounded-full px-4 py-1.5 mb-4">
            <ShieldCheck className="w-4 h-4 text-green-700" />
            <span className="font-urdu text-sm font-semibold text-green-800">صرف تصدیق شدہ ذرائع</span>
          </div>
          <h2 className="font-urdu text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            تازہ ترین اسکیمز اور اپڈیٹس
          </h2>
          <p className="font-urdu text-base text-gray-500 max-w-2xl mx-auto leading-loose">
            حکومتی اسکیموں کی تصدیق شدہ معلومات — ہر کارڈ کے ساتھ آفیشل ذریعے کا روابط موجود ہے۔
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, i) => {
            const guide = getGuide(card.guideSlug);
            return (
              <article
                key={card.id}
                className="bg-white rounded-2xl overflow-hidden shadow-md card-hover border border-gray-100 flex flex-col animate-fade-up"
                style={{ animationDelay: `${(i % 9) * 0.05}s`, opacity: 0 }}
              >
                {/* Thumbnail */}
                {card.imageUrl ? (
                  <div className="h-40 overflow-hidden bg-green-50">
                    <img
                      src={card.imageUrl}
                      alt={card.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="h-40 gradient-green-soft flex items-center justify-center">
                    <ShieldCheck className="w-10 h-10 text-green-600" />
                  </div>
                )}

                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
                    <CalendarDays className="w-3.5 h-3.5" />
                    <span className="font-urdu">{card.dateUr}</span>
                  </div>

                  <h3 className="font-urdu text-base font-bold text-gray-900 mb-2 leading-snug">
                    {card.title}
                  </h3>
                  <p className="font-urdu text-sm text-gray-500 leading-relaxed mb-4 flex-1">
                    {card.description}
                  </p>

                  {/* Official source link */}
                  <a
                    href={card.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-green-700 font-urdu text-xs font-bold hover:underline mb-3"
                    dir="auto"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    آفیشل ذریعہ: <span dir="ltr">{card.sourceLabel}</span>
                  </a>

                  <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-gray-50">
                    {guide && (
                      <button
                        onClick={() => navigate(`/schemes/${guide.slug}`)}
                        className="font-urdu text-xs font-bold text-gray-500 hover:text-green-700 transition-colors px-2 py-1.5"
                      >
                        مکمل گائیڈ پڑھیں
                      </button>
                    )}
                    <VideoAdButton className="!px-3 !py-1.5 !text-xs ml-auto" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
