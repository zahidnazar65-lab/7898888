import { useState, useEffect } from 'react';
import {
  LayoutDashboard, FileText, Newspaper, Users, LogOut, Plus,
  Edit2, Trash2, Eye, EyeOff, X, Save, Search, Filter,
  Wallet, Clock, CheckCircle2, XCircle
} from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { supabase } from '@/lib/supabase';
import { navigate } from '@/lib/router';
import type { Scheme, NewsItem, Application } from '@/lib/supabase';
import AdminLogin from './AdminLogin';

type Tab = 'overview' | 'schemes' | 'news' | 'applications';

export default function AdminDashboard() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const [tab, setTab] = useState<Tab>('overview');
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [dataLoading, setDataLoading] = useState(true);

  async function loadData() {
    setDataLoading(true);
    try {
      const [s, n, a] = await Promise.all([
        supabase.from('schemes').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: false }),
        supabase.from('news').select('*').order('created_at', { ascending: false }),
        supabase.from('applications').select('*').order('created_at', { ascending: false }),
      ]);
      setSchemes((s.data as Scheme[]) || []);
      setNews((n.data as NewsItem[]) || []);
      setApplications((a.data as Application[]) || []);
    } finally {
      setDataLoading(false);
    }
  }

  useEffect(() => {
    if (isAdmin) void loadData();
  }, [isAdmin]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="font-urdu text-gray-400">لوڈ ہو رہا ہے...</div>
      </div>
    );
  }

  if (!user || !isAdmin) {
    return <AdminLogin />;
  }

  const navItems: { key: Tab; label: string; icon: typeof LayoutDashboard; count?: number }[] = [
    { key: 'overview', label: 'جائزہ', icon: LayoutDashboard },
    { key: 'schemes', label: 'اسکیموں', icon: FileText, count: schemes.length },
    { key: 'news', label: 'خبریں', icon: Newspaper, count: news.length },
    { key: 'applications', label: 'درخواستیں', icon: Users, count: applications.length },
  ];

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Top bar */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl gradient-green flex items-center justify-center">
                <LayoutDashboard className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-urdu font-bold text-gray-900 text-sm">ایڈمن ڈیش بورڈ</div>
                <div className="text-xs text-gray-400" dir="ltr">{user.email}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/')}
                className="font-urdu text-sm text-gray-500 hover:text-green-700 transition-colors hidden sm:block"
              >
                ویب سائٹ دیکھیں
              </button>
              <button
                onClick={() => void signOut()}
                className="inline-flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-lg font-urdu text-sm font-medium hover:bg-red-100 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">لاگ آؤٹ</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto scrollbar-thin pb-1">
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => setTab(item.key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-urdu text-sm font-medium transition-all whitespace-nowrap ${
                tab === item.key
                  ? 'gradient-green text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-green-50'
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
              {item.count !== undefined && (
                <span className={`text-xs px-1.5 rounded-full ${
                  tab === item.key ? 'bg-white/20' : 'bg-gray-100'
                }`}>
                  {item.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {tab === 'overview' && <Overview schemes={schemes} news={news} applications={applications} />}
        {tab === 'schemes' && <SchemesManager schemes={schemes} loading={dataLoading} onRefresh={loadData} />}
        {tab === 'news' && <NewsManager news={news} loading={dataLoading} onRefresh={loadData} />}
        {tab === 'applications' && <ApplicationsManager applications={applications} loading={dataLoading} onRefresh={loadData} />}
      </div>
    </div>
  );
}

function Overview({ schemes, news, applications }: { schemes: Scheme[]; news: NewsItem[]; applications: Application[] }) {
  const approved = applications.filter((a) => a.application_status === 'approved').length;
  const paid = applications.filter((a) => a.payment_status === 'paid').length;
  const pending = applications.filter((a) => a.application_status === 'submitted').length;

  const cards = [
    { label: 'کل درخواستیں', value: applications.length, icon: Users, color: 'bg-blue-100 text-blue-700' },
    { label: 'منظور شدہ', value: approved, icon: CheckCircle2, color: 'bg-green-100 text-green-700' },
    { label: 'ادائیگی مکمل', value: paid, icon: Wallet, color: 'bg-emerald-100 text-emerald-700' },
    { label: 'زیر التواء', value: pending, icon: Clock, color: 'bg-amber-100 text-amber-700' },
    { label: 'کل اسکیمیں', value: schemes.length, icon: FileText, color: 'bg-purple-100 text-purple-700' },
    { label: 'کل خبریں', value: news.length, icon: Newspaper, color: 'bg-pink-100 text-pink-700' },
  ];

  return (
    <div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {cards.map((c, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-5 shadow-sm border border-gray-50 animate-fade-up"
            style={{ animationDelay: `${i * 0.05}s`, opacity: 0 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="font-urdu text-sm text-gray-400 mb-1">{c.label}</div>
                <div className="text-2xl font-bold text-gray-900" dir="ltr">{c.value}</div>
              </div>
              <div className={`w-12 h-12 rounded-xl ${c.color} flex items-center justify-center`}>
                <c.icon className="w-6 h-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent applications */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-50 p-6">
        <h3 className="font-urdu text-lg font-bold text-gray-900 mb-4">حالیہ درخواستیں</h3>
        <div className="space-y-2">
          {applications.slice(0, 5).map((app) => (
            <div key={app.id} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
              <div>
                <div className="font-urdu font-medium text-gray-700 text-sm">{app.full_name}</div>
                <div className="text-xs text-gray-400" dir="ltr">{app.mobile_number} · {app.payment_method}</div>
              </div>
              <div className="flex gap-2">
                <span className={`text-xs px-2 py-0.5 rounded-full font-urdu ${
                  app.application_status === 'approved' ? 'bg-green-100 text-green-700' :
                  app.application_status === 'rejected' ? 'bg-red-100 text-red-700' :
                  app.application_status === 'under_review' ? 'bg-amber-100 text-amber-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {app.application_status === 'approved' ? 'منظور' :
                   app.application_status === 'rejected' ? 'رد' :
                   app.application_status === 'under_review' ? 'جائزہ' : 'جمع شدہ'}
                </span>
              </div>
            </div>
          ))}
          {applications.length === 0 && (
            <p className="font-urdu text-sm text-gray-400 text-center py-4">کوئی درخواست نہیں</p>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================
// Schemes Manager
// ============================
function SchemesManager({ schemes, loading, onRefresh }: { schemes: Scheme[]; loading: boolean; onRefresh: () => void }) {
  const [editing, setEditing] = useState<Scheme | null>(null);
  const [showForm, setShowForm] = useState(false);

  function openNew() {
    setEditing(null);
    setShowForm(true);
  }

  function openEdit(s: Scheme) {
    setEditing(s);
    setShowForm(true);
  }

  async function deleteScheme(id: string) {
    if (!confirm('کیا آپ واقعی اس اسکیم کو حذف کرنا چاہتے ہیں؟')) return;
    await supabase.from('schemes').delete().eq('id', id);
    void onRefresh();
  }

  async function togglePublish(s: Scheme) {
    await supabase.from('schemes').update({ is_published: !s.is_published }).eq('id', s.id);
    void onRefresh();
  }

  if (showForm) {
    return <SchemeForm scheme={editing} onClose={() => { setShowForm(false); void onRefresh(); }} />;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-urdu text-xl font-bold text-gray-900">اسکیموں کا انتظام</h2>
        <button
          onClick={openNew}
          className="btn-primary px-4 py-2.5 rounded-xl font-urdu text-sm font-bold inline-flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          نئی اسکیم
        </button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => <div key={i} className="h-20 skeleton rounded-2xl" />)}
        </div>
      ) : (
        <div className="space-y-3">
          {schemes.map((s) => (
            <div key={s.id} className="bg-white rounded-2xl shadow-sm border border-gray-50 p-4 flex items-center gap-4 animate-fade-up">
              <div className="w-12 h-12 rounded-xl gradient-green-soft flex items-center justify-center flex-shrink-0">
                <FileText className="w-6 h-6 text-green-700" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-urdu font-bold text-gray-900 text-sm truncate">{s.title_ur || s.title}</h3>
                  {s.is_featured && (
                    <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-urdu">خصوصی</span>
                  )}
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span dir="ltr">{s.amount || '—'}</span>
                  <span className="font-urdu">{s.category}</span>
                  <span className={`px-2 py-0.5 rounded-full font-urdu ${s.is_published ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {s.is_published ? 'شائع شدہ' : 'مسودہ'}
                  </span>
                </div>
              </div>
              <div className="flex gap-1.5">
                <button
                  onClick={() => togglePublish(s)}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                  title={s.is_published ? 'چھپائیں' : 'شائع کریں'}
                >
                  {s.is_published ? <Eye className="w-4 h-4 text-green-600" /> : <EyeOff className="w-4 h-4 text-gray-400" />}
                </button>
                <button
                  onClick={() => openEdit(s)}
                  className="p-2 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  <Edit2 className="w-4 h-4 text-blue-600" />
                </button>
                <button
                  onClick={() => void deleteScheme(s.id)}
                  className="p-2 rounded-lg hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="w-4 h-4 text-red-500" />
                </button>
              </div>
            </div>
          ))}
          {schemes.length === 0 && (
            <div className="text-center py-12 bg-white rounded-2xl">
              <p className="font-urdu text-gray-400">کوئی اسکیم نہیں۔ نئی اسکیم شامل کریں۔</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function SchemeForm({ scheme, onClose }: { scheme: Scheme | null; onClose: () => void }) {
  const [form, setForm] = useState({
    title: scheme?.title || '',
    title_ur: scheme?.title_ur || '',
    description: scheme?.description || '',
    description_ur: scheme?.description_ur || '',
    image_url: scheme?.image_url || '',
    eligibility: scheme?.eligibility || '',
    eligibility_ur: scheme?.eligibility_ur || '',
    amount: scheme?.amount || '',
    application_link: scheme?.application_link || '/apply',
    category: scheme?.category || 'assistance',
    is_published: scheme?.is_published ?? false,
    is_featured: scheme?.is_featured ?? false,
    sort_order: scheme?.sort_order ?? 0,
  });
  const [saving, setSaving] = useState(false);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      if (scheme) {
        await supabase.from('schemes').update({ ...form, updated_at: new Date().toISOString() }).eq('id', scheme.id);
      } else {
        await supabase.from('schemes').insert(form);
      }
      onClose();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-urdu text-xl font-bold text-gray-900">
          {scheme ? 'اسکیم میں ترمیم' : 'نئی اسکیم'}
        </h2>
        <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100">
          <X className="w-5 h-5 text-gray-500" />
        </button>
      </div>

      <form onSubmit={save} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="عنوان (English)" value={form.title} onChange={(v) => setForm({ ...form, title: v })} />
          <Field label="عنوان (Urdu)" value={form.title_ur} onChange={(v) => setForm({ ...form, title_ur: v })} urdu />
        </div>
        <Field label="تفصیل (English)" value={form.description} onChange={(v) => setForm({ ...form, description: v })} textarea />
        <Field label="تفصیل (Urdu)" value={form.description_ur} onChange={(v) => setForm({ ...form, description_ur: v })} textarea urdu />
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="اہلیت (English)" value={form.eligibility} onChange={(v) => setForm({ ...form, eligibility: v })} textarea />
          <Field label="اہلیت (Urdu)" value={form.eligibility_ur} onChange={(v) => setForm({ ...form, eligibility_ur: v })} textarea urdu />
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          <Field label="رقم" value={form.amount} onChange={(v) => setForm({ ...form, amount: v })} />
          <Field label="درخواست کا لنک" value={form.application_link} onChange={(v) => setForm({ ...form, application_link: v })} />
          <div>
            <label className="block font-urdu text-sm font-bold text-gray-700 mb-2">زرخ</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-green-500 outline-none text-sm bg-white"
            >
              <option value="assistance">مالی امداد</option>
              <option value="education">تعلیم</option>
              <option value="health">صحت</option>
              <option value="women">خواتین</option>
            </select>
          </div>
        </div>
        <Field label="تصویر کا لنک (اختیاری)" value={form.image_url} onChange={(v) => setForm({ ...form, image_url: v })} />
        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.is_published}
              onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
              className="w-5 h-5 rounded accent-green-600"
            />
            <span className="font-urdu text-sm font-medium text-gray-700">شائع کریں</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.is_featured}
              onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
              className="w-5 h-5 rounded accent-green-600"
            />
            <span className="font-urdu text-sm font-medium text-gray-700">خصوصی اسکیم</span>
          </label>
        </div>
        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={saving} className="btn-primary px-6 py-2.5 rounded-xl font-urdu text-sm font-bold disabled:opacity-50 inline-flex items-center gap-2">
            <Save className="w-4 h-4" />
            {saving ? 'محفوظ ہو رہا ہے...' : 'محفوظ کریں'}
          </button>
          <button type="button" onClick={onClose} className="px-6 py-2.5 rounded-xl bg-gray-100 text-gray-600 font-urdu text-sm font-medium hover:bg-gray-200 transition-colors">
            منسوخ
          </button>
        </div>
      </form>
    </div>
  );
}

// ============================
// News Manager
// ============================
function NewsManager({ news, loading, onRefresh }: { news: NewsItem[]; loading: boolean; onRefresh: () => void }) {
  const [editing, setEditing] = useState<NewsItem | null>(null);
  const [showForm, setShowForm] = useState(false);

  async function deleteNews(id: string) {
    if (!confirm('خبر حذف کریں؟')) return;
    await supabase.from('news').delete().eq('id', id);
    void onRefresh();
  }

  async function togglePublish(n: NewsItem) {
    await supabase.from('news').update({ is_published: !n.is_published }).eq('id', n.id);
    void onRefresh();
  }

  if (showForm) {
    return <NewsForm item={editing} onClose={() => { setShowForm(false); void onRefresh(); }} />;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-urdu text-xl font-bold text-gray-900">خبروں کا انتظام</h2>
        <button
          onClick={() => { setEditing(null); setShowForm(true); }}
          className="btn-primary px-4 py-2.5 rounded-xl font-urdu text-sm font-bold inline-flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          نئی خبر
        </button>
      </div>

      {loading ? (
        <div className="space-y-3">{[1, 2].map((i) => <div key={i} className="h-20 skeleton rounded-2xl" />)}</div>
      ) : (
        <div className="space-y-3">
          {news.map((n) => (
            <div key={n.id} className="bg-white rounded-2xl shadow-sm border border-gray-50 p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-pink-50 flex items-center justify-center flex-shrink-0">
                <Newspaper className="w-6 h-6 text-pink-600" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-urdu font-bold text-gray-900 text-sm truncate">{n.title_ur || n.title}</h3>
                <div className="flex items-center gap-3 text-xs text-gray-400 mt-1">
                  <span dir="ltr">{new Date(n.created_at).toLocaleDateString()}</span>
                  <span className={`px-2 py-0.5 rounded-full font-urdu ${n.is_published ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {n.is_published ? 'شائع شدہ' : 'مسودہ'}
                  </span>
                </div>
              </div>
              <div className="flex gap-1.5">
                <button onClick={() => togglePublish(n)} className="p-2 rounded-lg hover:bg-gray-100">
                  {n.is_published ? <Eye className="w-4 h-4 text-green-600" /> : <EyeOff className="w-4 h-4 text-gray-400" />}
                </button>
                <button onClick={() => { setEditing(n); setShowForm(true); }} className="p-2 rounded-lg hover:bg-blue-50">
                  <Edit2 className="w-4 h-4 text-blue-600" />
                </button>
                <button onClick={() => void deleteNews(n.id)} className="p-2 rounded-lg hover:bg-red-50">
                  <Trash2 className="w-4 h-4 text-red-500" />
                </button>
              </div>
            </div>
          ))}
          {news.length === 0 && (
            <div className="text-center py-12 bg-white rounded-2xl">
              <p className="font-urdu text-gray-400">کوئی خبر نہیں۔ نئی خبر شامل کریں۔</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function NewsForm({ item, onClose }: { item: NewsItem | null; onClose: () => void }) {
  const [form, setForm] = useState({
    title: item?.title || '',
    title_ur: item?.title_ur || '',
    body: item?.body || '',
    body_ur: item?.body_ur || '',
    image_url: item?.image_url || '',
    is_published: item?.is_published ?? false,
  });
  const [saving, setSaving] = useState(false);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      if (item) {
        await supabase.from('news').update({ ...form, updated_at: new Date().toISOString() }).eq('id', item.id);
      } else {
        await supabase.from('news').insert(form);
      }
      onClose();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-urdu text-xl font-bold text-gray-900">{item ? 'خبر میں ترمیم' : 'نئی خبر'}</h2>
        <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100"><X className="w-5 h-5 text-gray-500" /></button>
      </div>
      <form onSubmit={save} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="عنوان (English)" value={form.title} onChange={(v) => setForm({ ...form, title: v })} />
          <Field label="عنوان (Urdu)" value={form.title_ur} onChange={(v) => setForm({ ...form, title_ur: v })} urdu />
        </div>
        <Field label="متن (English)" value={form.body} onChange={(v) => setForm({ ...form, body: v })} textarea />
        <Field label="متن (Urdu)" value={form.body_ur} onChange={(v) => setForm({ ...form, body_ur: v })} textarea urdu />
        <Field label="تصویر کا لنک (اختیاری)" value={form.image_url} onChange={(v) => setForm({ ...form, image_url: v })} />
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={form.is_published} onChange={(e) => setForm({ ...form, is_published: e.target.checked })} className="w-5 h-5 rounded accent-green-600" />
          <span className="font-urdu text-sm font-medium text-gray-700">شائع کریں</span>
        </label>
        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={saving} className="btn-primary px-6 py-2.5 rounded-xl font-urdu text-sm font-bold disabled:opacity-50 inline-flex items-center gap-2">
            <Save className="w-4 h-4" />{saving ? 'محفوظ ہو رہا ہے...' : 'محفوظ کریں'}
          </button>
          <button type="button" onClick={onClose} className="px-6 py-2.5 rounded-xl bg-gray-100 text-gray-600 font-urdu text-sm font-medium hover:bg-gray-200">منسوخ</button>
        </div>
      </form>
    </div>
  );
}

// ============================
// Applications Manager
// ============================
function ApplicationsManager({ applications, loading, onRefresh }: { applications: Application[]; loading: boolean; onRefresh: () => void }) {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filtered = applications.filter((a) => {
    const matchesSearch = a.full_name.includes(search) || a.mobile_number.includes(search);
    const matchesFilter = filterStatus === 'all' || a.application_status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  async function updateStatus(app: Application, field: 'application_status' | 'payment_status', value: string) {
    await supabase.from('applications').update({ [field]: value, updated_at: new Date().toISOString() }).eq('id', app.id);
    void onRefresh();
  }

  return (
    <div>
      <h2 className="font-urdu text-xl font-bold text-gray-900 mb-4">درخواستوں کا انتظام</h2>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="نام یا نمبر تلاش کریں"
            className="w-full pr-11 pl-4 py-2.5 rounded-xl border border-gray-200 focus:border-green-500 outline-none text-sm font-urdu"
          />
        </div>
        <div className="relative">
          <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="pr-11 pl-4 py-2.5 rounded-xl border border-gray-200 focus:border-green-500 outline-none text-sm font-urdu bg-white"
          >
            <option value="all">تمام</option>
            <option value="submitted">جمع شدہ</option>
            <option value="under_review">جائزے میں</option>
            <option value="approved">منظور شدہ</option>
            <option value="rejected">رد شدہ</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">{[1, 2, 3].map((i) => <div key={i} className="h-24 skeleton rounded-2xl" />)}</div>
      ) : (
        <div className="space-y-3">
          {filtered.map((app) => (
            <div key={app.id} className="bg-white rounded-2xl shadow-sm border border-gray-50 p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="font-urdu font-bold text-gray-900">{app.full_name}</div>
                  <div className="text-sm text-gray-400 mt-0.5" dir="ltr">
                    {app.mobile_number} · {app.payment_method} · {new Date(app.created_at).toLocaleDateString()}
                  </div>
                  {app.wallet_account_name && (
                    <div className="text-xs text-gray-500 mt-1 font-urdu">
                      واallet: {app.wallet_account_name} <span dir="ltr">({app.wallet_number})</span>
                    </div>
                  )}
                  {app.shared_count > 0 && (
                    <div className="text-xs text-green-600 mt-1 font-urdu">
                      {app.shared_count} دوستوں کو بتایا
                    </div>
                  )}
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-urdu text-xs text-gray-400 mb-1">درخواست کی حالت</label>
                  <select
                    value={app.application_status}
                    onChange={(e) => void updateStatus(app, 'application_status', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-green-500 outline-none text-sm font-urdu bg-white"
                  >
                    <option value="submitted">جمع شدہ</option>
                    <option value="under_review">جائزے کے مرحلے میں</option>
                    <option value="approved">منظور شدہ</option>
                    <option value="rejected">رد شدہ</option>
                  </select>
                </div>
                <div>
                  <label className="block font-urdu text-xs text-gray-400 mb-1">ادائیگی کی حالت</label>
                  <select
                    value={app.payment_status}
                    onChange={(e) => void updateStatus(app, 'payment_status', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-green-500 outline-none text-sm font-urdu bg-white"
                  >
                    <option value="pending">زیر التواء</option>
                    <option value="paid">ادائیگی مکمل</option>
                    <option value="failed">ناکام</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-12 bg-white rounded-2xl">
              <p className="font-urdu text-gray-400">کوئی درخواست نہیں ملی</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ============================
// Shared Field component
// ============================
function Field({
  label, value, onChange, textarea, urdu
}: {
  label: string; value: string; onChange: (v: string) => void; textarea?: boolean; urdu?: boolean;
}) {
  return (
    <div>
      <label className="block font-urdu text-sm font-bold text-gray-700 mb-2">{label}</label>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          className={`w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all text-sm ${urdu ? 'font-urdu' : ''}`}
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all text-sm ${urdu ? 'font-urdu' : ''}`}
        />
      )}
    </div>
  );
}
