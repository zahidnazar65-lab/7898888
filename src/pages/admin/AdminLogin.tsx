import { useState } from 'react';
import { Lock, Mail, Shield, AlertCircle, Loader2, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { navigate } from '@/lib/router';

export default function AdminLogin() {
  const { signIn, signUp } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<'login' | 'signup'>('login');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        const { error: err } = await signIn(email, password);
        if (err) setError(err);
      } else {
        const { error: err } = await signUp(email, password);
        if (err) setError(err);
        else navigate('/admin');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-900 via-green-800 to-green-700 p-4">
      <div className="absolute inset-0 hero-pattern" />

      <div className="relative w-full max-w-md">
        <button
          onClick={() => navigate('/')}
          className="text-white/70 hover:text-white text-sm mb-6 inline-flex items-center gap-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="font-urdu">صفحہ اول پر واپس</span>
        </button>

        <div className="bg-white rounded-3xl shadow-2xl p-8 animate-scale-in">
          <div className="text-center mb-8">
            <div className="inline-flex w-16 h-16 rounded-2xl gradient-green items-center justify-center mb-4 shadow-lg">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="font-urdu text-2xl font-bold text-gray-900 mb-1">
              ایڈمن ڈیش بورڈ
            </h1>
            <p className="font-urdu text-sm text-gray-400">
              {mode === 'login' ? 'اپنا اکاؤنٹ کھولیں' : 'نیا ایڈمن اکاؤنٹ بنائیں'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block font-urdu text-sm font-bold text-gray-700 mb-2">
                ای میل
              </label>
              <div className="relative">
                <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.pk"
                  dir="ltr"
                  className="w-full pr-11 pl-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all text-right"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block font-urdu text-sm font-bold text-gray-700 mb-2">
                پاس ورڈ
              </label>
              <div className="relative">
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  dir="ltr"
                  className="w-full pr-11 pl-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all text-right"
                  required
                  minLength={6}
                />
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 flex items-start gap-2 animate-fade-in">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="font-urdu text-sm text-red-700">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3.5 rounded-xl font-urdu text-base font-bold disabled:opacity-50"
            >
              {loading ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  براہ کرم انتظار کریں...
                </span>
              ) : mode === 'login' ? (
                'لاگ ان'
              ) : (
                'اکاؤنٹ بنائیں'
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => {
                setMode(mode === 'login' ? 'signup' : 'login');
                setError('');
              }}
              className="font-urdu text-sm text-green-700 hover:text-green-800 transition-colors"
            >
              {mode === 'login' ? 'اکاؤنٹ نہیں ہے؟ بنائیں' : 'پہلے سے اکاؤنٹ ہے؟ لاگ ان کریں'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
