import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Zap, Shield, Download, Star, CheckCircle2, Bot, Palette } from 'lucide-react';

const FEATURES = [
  {
    icon: Bot,
    title: 'Gemini AI Writing',
    desc: 'AI writes your summary, improves job description bullets, suggests role-specific skills, and creates a full cover letter.',
    color: '#d1fae5',
    iconColor: '#059669',
  },
  {
    icon: Zap,
    title: 'Real-Time Preview',
    desc: 'See your resume update live as you type — what you see on screen is exactly what gets printed.',
    color: '#fef3c7',
    iconColor: '#d97706',
  },
  {
    icon: Palette,
    title: '4 Premium Templates',
    desc: 'Choose from Modern, Classic, Minimalist, or Executive designs — all ATS-friendly and print-ready.',
    color: '#ede9fe',
    iconColor: '#7c3aed',
  },
  {
    icon: Shield,
    title: 'ATS Score Checker',
    desc: 'Built-in readiness score shows exactly what\'s missing so your resume passes automated screening systems.',
    color: '#dbeafe',
    iconColor: '#2563eb',
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Fill Your Details',
    desc: 'Enter personal info, work experience, education, and skills in our clean tabbed editor.',
  },
  {
    num: '02',
    title: 'Let AI Enhance It',
    desc: 'Hit the AI buttons to supercharge your summary, bullet points, skills list, and cover letter.',
  },
  {
    num: '03',
    title: 'Export & Apply',
    desc: 'Pick a template, review the live preview, and download a pixel-perfect PDF. Done.',
  },
];

const TEMPLATE_PREVIEWS = [
  { name: 'Modern',     accent: '#0f766e', bg: '#f0fdfa', label: 'Teal sidebar + photo' },
  { name: 'Classic',    accent: '#0f172a', bg: '#f8fafc', label: 'Elegant two-column' },
  { name: 'Minimalist', accent: '#475569', bg: '#f1f5f9', label: 'Ultra-clean & spacious' },
  { name: 'Executive',  accent: '#1e3a5f', bg: '#f0f4ff', label: 'Navy + gold accents' },
];

export default function Dashboard() {
  return (
    <div className="space-y-24 pb-8">

      {/* ── Hero ── */}
      <section className="text-center pt-12 animate-in fade-in zoom-in-95 duration-500">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-bold mb-8 shadow-sm">
          <Sparkles size={13} className="text-emerald-500" />
          Powered by Google Gemini 2.5 Flash
        </div>

        {/* Headline */}
        <h1 className="text-6xl sm:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.05] mb-6">
          Build Your<br />
          <span className="text-gradient">Dream Resume</span><br />
          with AI
        </h1>

        <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed mb-10">
          Stop staring at a blank page. Our AI writes your professional summary, rewrites
          weak bullet points, suggests skills, and generates a cover letter — in seconds.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 justify-center mb-10">
          <Link
            to="/editor"
            id="hero-cta-primary"
            className="inline-flex items-center gap-2 px-8 py-4 font-bold rounded-2xl text-white text-lg transition-all duration-300 hover:-translate-y-1 shadow-xl"
            style={{ background: 'linear-gradient(135deg, #10b981, #0d9488)', boxShadow: '0 20px 40px rgba(16,185,129,0.3)' }}
          >
            <Sparkles size={20} /> Build My Resume — Free
          </Link>
          <a
            href="#how-it-works"
            className="inline-flex items-center gap-2 px-8 py-4 font-bold rounded-2xl bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:-translate-y-1 transition-all duration-300 text-lg shadow-md"
          >
            See How It Works
          </a>
        </div>

        {/* Social proof */}
        <div className="flex items-center justify-center gap-2 text-slate-500 text-sm">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
            ))}
          </div>
          <span className="font-semibold ml-1">4.9 / 5 from 1,200+ users</span>
        </div>
      </section>

      {/* ── Feature Cards ── */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {FEATURES.map((f) => {
          const Icon = f.icon;
          return (
            <div
              key={f.title}
              className="group glass p-6 rounded-2xl hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 bg-white/40 border border-white/60"
            >
              <div
                className="p-3 rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform duration-300"
                style={{ backgroundColor: f.color }}
              >
                <Icon size={22} style={{ color: f.iconColor }} />
              </div>
              <h3 className="font-bold text-slate-800 mb-1.5 text-sm">{f.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
            </div>
          );
        })}
      </section>

      {/* ── Template Previews ── */}
      <section className="text-center">
        <h2 className="text-4xl font-extrabold text-slate-900 mb-3">4 Professional Templates</h2>
        <p className="text-slate-500 mb-10 text-lg">All ATS-friendly, all print-ready. Pick your style.</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {TEMPLATE_PREVIEWS.map(t => (
            <Link
              key={t.name}
              to="/editor"
              className="group relative overflow-hidden rounded-2xl border border-white/60 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white/40 backdrop-blur-sm"
              style={{ borderColor: t.accent + '30' }}
            >
              {/* Mini resume mockup */}
              <div className="p-4" style={{ backgroundColor: t.bg }}>
                {/* Header bar */}
                <div className="rounded-lg mb-3 p-2.5 flex items-center gap-2" style={{ backgroundColor: t.accent }}>
                  <div className="w-6 h-6 rounded-full bg-white/30 flex-shrink-0" />
                  <div className="flex-1 space-y-1">
                    <div className="h-1.5 rounded bg-white/60 w-4/5" />
                    <div className="h-1 rounded bg-white/40 w-3/5" />
                  </div>
                </div>
                {/* Content lines */}
                <div className="space-y-1.5 px-1">
                  {[80, 65, 90, 55, 75].map((w, i) => (
                    <div key={i} className="h-1 rounded bg-slate-300/60" style={{ width: `${w}%` }} />
                  ))}
                </div>
              </div>
              {/* Label */}
              <div className="px-4 py-3 text-left">
                <div className="font-bold text-sm text-slate-800">{t.name}</div>
                <div className="text-xs text-slate-400 mt-0.5">{t.label}</div>
              </div>
              {/* Hover overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200" style={{ background: t.accent + 'cc' }}>
                <span className="text-white font-bold text-sm flex items-center gap-1.5">
                  Use This <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── How It Works ── */}
      <section id="how-it-works" className="text-center">
        <h2 className="text-4xl font-extrabold text-slate-900 mb-3">How It Works</h2>
        <p className="text-slate-500 mb-12 text-lg">From blank page to dream job in 3 steps</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector lines */}
          <div className="hidden md:block absolute top-10 left-[33%] right-[33%] h-0.5 bg-gradient-to-r from-emerald-300 via-emerald-200 to-emerald-300 z-0" />
          {STEPS.map((s) => (
            <div key={s.num} className="relative z-10 group">
              <div className="glass p-8 rounded-3xl bg-white/40 border border-white/60 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left">
                <div
                  className="text-5xl font-extrabold mb-5 leading-none"
                  style={{ color: '#d1fae5' }}
                >
                  {s.num}
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">{s.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="text-center glass p-12 rounded-3xl border border-emerald-100" style={{ background: 'linear-gradient(135deg, #ecfdf5, #f0fdfa)' }}>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-emerald-200 text-emerald-700 text-sm font-bold mb-6 shadow-sm">
          <Download size={13} className="text-emerald-500" />
          Free PDF export — no watermarks
        </div>
        <h2 className="text-4xl font-extrabold text-slate-900 mb-3">Ready to Land Your Dream Job?</h2>
        <p className="text-slate-500 mb-8 text-lg max-w-xl mx-auto">
          Join thousands of professionals who built their winning resume with ResumeAI.
        </p>
        <Link
          to="/editor"
          id="bottom-cta"
          className="inline-flex items-center gap-2 px-10 py-4 font-bold rounded-2xl text-white text-lg transition-all duration-300 hover:-translate-y-1 shadow-xl"
          style={{ background: 'linear-gradient(135deg, #10b981, #0d9488)', boxShadow: '0 20px 40px rgba(16,185,129,0.3)' }}
        >
          Start Building Now <ArrowRight size={20} />
        </Link>
        <div className="mt-8 flex flex-wrap justify-center gap-5 text-sm text-slate-500">
          {['Free forever', 'No sign-up required', 'Instant PDF export', 'ATS optimized', '4 AI features'].map(t => (
            <span key={t} className="flex items-center gap-1.5">
              <CheckCircle2 size={13} className="text-emerald-500" /> {t}
            </span>
          ))}
        </div>
      </section>

    </div>
  );
}
