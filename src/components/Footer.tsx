import { Shield, Phone, Mail, MapPin, Heart } from 'lucide-react';
import { navigate } from '@/lib/router';

export default function Footer() {
  return (
    <footer className="gradient-green text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center backdrop-blur">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-urdu text-lg font-bold">مالی امداد اسکیم</div>
                <div className="text-xs text-green-200">Pakistan Financial Aid</div>
              </div>
            </div>
            <p className="font-urdu text-sm text-green-100 leading-loose">
              پاکستان میں غریب اور ضرورت مند خاندانوں کو مالی امداد فراہم کرنے کے لیے ایک پلیٹ فارم۔ سی ایم مریم نواز کی Rs. 10,000 امداد مہم کا حصہ بنیں۔
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-urdu text-base font-bold mb-4 text-white">فوری روابط</h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'صفحہ اول', path: '/' },
                { label: 'درخواست', path: '/apply' },
                { label: 'حالت', path: '/status' },
                { label: 'About', path: '/about' },
                { label: 'Contact', path: '/contact' },
                { label: 'FAQ', path: '/faq' },
                { label: 'پرائیویسی', path: '/privacy' },
                { label: 'شرائط', path: '/terms' },
              ].map((link) => (
                <button
                  key={link.path}
                  onClick={() => navigate(link.path)}
                  className="font-urdu text-sm text-green-100 hover:text-white transition-colors text-right"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-urdu text-base font-bold mb-4 text-white">رابطہ</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-green-100">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span className="font-urdu text-sm">0800-00000</span>
              </div>
              <div className="flex items-center gap-3 text-green-100">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm" dir="ltr">info@example.pk</span>
              </div>
              <div className="flex items-center gap-3 text-green-100">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span className="font-urdu text-sm">لاہور، پنجاب، پاکستان</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/15 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-urdu text-sm text-green-200 text-center sm:text-right">
            © 2026 پاکستان مالی امداد اسکیم۔ جملہ حقوق محفوظ ہیں۔
          </p>
          <p className="text-xs text-green-300 flex items-center gap-1.5">
            <span className="font-urdu">پاکستان کے لیے بنایا گیا</span>
            <Heart className="w-3.5 h-3.5 fill-white" />
          </p>
        </div>
      </div>
    </footer>
  );
}
