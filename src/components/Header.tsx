import { useState } from 'react';
import { Menu, X, Shield, Home, FileText, CheckCircle, Info, Mail, Phone, HelpCircle, LayoutDashboard } from 'lucide-react';
import { navigate } from '@/lib/router';

const navItems = [
  { label: 'صفحہ اول', labelEn: 'Home', path: '/', icon: Home },
  { label: 'سکیموں', labelEn: 'Schemes', path: '/#schemes', icon: FileText },
  { label: 'نئی سرکاری اسکیمیں', labelEn: 'New Gov Schemes', path: '/new-schemes', icon: FileText },
  { label: 'درخواست', labelEn: 'Apply', path: '/apply', icon: CheckCircle },
  { label: 'حالت چیک کریں', labelEn: 'Status', path: '/status', icon: Info },
  { label: 'About', labelEn: 'About', path: '/about', icon: Info },
  { label: 'Contact', labelEn: 'Contact', path: '/contact', icon: Mail },
  { label: 'FAQ', labelEn: 'FAQ', path: '/faq', icon: HelpCircle },
  { label: 'ایڈمن', labelEn: 'Admin', path: '/admin', icon: LayoutDashboard },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  function handleNav(path: string) {
    if (path.includes('#')) {
      const [base, anchor] = path.split('#');
      if (base === '/' || base === '') {
        navigate('/');
        setTimeout(() => {
          document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        navigate(path);
      }
    } else {
      navigate(path);
    }
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 glass border-b border-green-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button onClick={() => handleNav('/')} className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl gradient-green flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div className="text-right">
              <div className="font-urdu text-lg font-bold text-green-800 leading-tight">
                مالی امداد اسکیم
              </div>
              <div className="text-[10px] text-green-600 font-medium tracking-wide">
                PAKISTAN FINANCIAL AID
              </div>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => handleNav(item.path)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-green-50 transition-all duration-200 flex items-center gap-1.5"
              >
                <item.icon className="w-4 h-4" />
                <span className="font-urdu">{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Mobile Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 rounded-lg text-green-700 hover:bg-green-50 transition-colors"
            aria-label="Menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {open && (
        <nav className="lg:hidden border-t border-green-100 bg-white animate-fade-in">
          <div className="px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => handleNav(item.path)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-green-50 transition-all"
              >
                <item.icon className="w-4 h-4 text-green-600" />
                <span className="font-urdu">{item.label}</span>
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
