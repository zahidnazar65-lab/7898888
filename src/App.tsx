import { AuthProvider } from '@/lib/auth';
import { ContentProvider } from '@/lib/content';
import { useRouter } from '@/lib/router';
import { useDocumentSeo } from '@/lib/seo';
import { getSchemeGuide } from '@/lib/schemeGuides';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AdBanner from '@/components/AdBanner';
import AdSocialBar from '@/components/AdSocialBar';
import { VideoAdProvider, VideoAdButton } from '@/components/VideoAd';
import LatestUpdates from '@/components/LatestUpdates';
import AdTopBanner from '@/components/AdTopBanner';
import AdSideBanner from '@/components/AdSideBanner';
import AdRectangleBanner from '@/components/AdRectangleBanner';
import Home from '@/pages/Home';
import Apply from '@/pages/Apply';
import Success from '@/pages/Success';
import Status from '@/pages/Status';
import AdminDashboard from '@/pages/admin/AdminDashboard';
import { About, Contact, Privacy, Terms, FAQ } from '@/pages/InfoPages';
import { SchemesIndex, SchemeGuidePage } from '@/pages/Schemes';
import NewSchemesPage from '@/pages/NewSchemes';

function Routes() {
  const path = useRouter();
  useDocumentSeo(path);

  // Admin route has its own full-screen layout
  if (path.startsWith('/admin')) {
    return <AdminDashboard />;
  }

  const guide = path.startsWith('/schemes/') ? getSchemeGuide(path.slice('/schemes/'.length)) : undefined;

  let page: React.ReactNode;
  if (path === '/' || path === '') {
    page = <Home />;
  } else if (path === '/apply') {
    page = <Apply />;
  } else if (path === '/success') {
    page = <Success />;
  } else if (path === '/status') {
    page = <Status />;
  } else if (path === '/about') {
    page = <About />;
  } else if (path === '/contact') {
    page = <Contact />;
  } else if (path === '/privacy') {
    page = <Privacy />;
  } else if (path === '/terms') {
    page = <Terms />;
  } else if (path === '/faq') {
    page = <FAQ />;
  } else if (path === '/schemes') {
    page = <SchemesIndex />;
  } else if (path === '/new-schemes') {
    page = <NewSchemesPage />;
  } else if (guide) {
    page = <SchemeGuidePage guide={guide} />;
  } else {
    page = (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="font-urdu text-6xl font-bold text-green-200 mb-4">404</div>
          <p className="font-urdu text-lg text-gray-500 mb-6">صفحہ نہیں ملا</p>
          <a href="/" className="btn-primary px-6 py-3 rounded-xl font-urdu font-bold inline-block">
            صفحہ اول پر جائیں
          </a>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl">
      <Header />
      <AdTopBanner />
      <div className="relative xl:flex xl:items-start">
        <main className="min-w-0 flex-1">{page}</main>
        <AdSideBanner />
      </div>
      <AdRectangleBanner />
      <AdBanner className="py-6" />
      <LatestUpdates />
      <Footer />
      <AdSocialBar />
    </div>
  );
}

export default function App() {
  return (
    <VideoAdProvider>
      <AuthProvider>
        <ContentProvider>
          <Routes />
        </ContentProvider>
      </AuthProvider>
    </VideoAdProvider>
  );
}
