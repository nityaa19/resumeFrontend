import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Sparkles } from 'lucide-react';

// Simple password strength scorer
function getStrength(pw) {
  if (!pw) return { score: 0, label: '', color: '' };
  let s = 0;
  if (pw.length >= 6)  s++;
  if (pw.length >= 10) s++;
  if (/[A-Z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  const map = [
    { label: '',          color: '#e2e8f0' },
    { label: 'Weak',      color: '#ef4444' },
    { label: 'Fair',      color: '#f97316' },
    { label: 'Good',      color: '#eab308' },
    { label: 'Strong',    color: '#22c55e' },
    { label: 'Very Strong', color: '#10b981' },
  ];
  return { score: s, ...map[s] };
}

export default function Register() {
  const [name,      setName]      = useState('');
  const [email,     setEmail]     = useState('');
  const [password,  setPassword]  = useState('');
  const [showPass,  setShowPass]  = useState(false);
  const [agreed,    setAgreed]    = useState(false);
  const [error,     setError]     = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const strength = getStrength(password);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!agreed) { setError('Please accept the terms to continue.'); return; }
    setError('');
    setIsLoading(true);
    try {
      await register(name, email, password);
      navigate('/editor');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const inputCls =
    'w-full px-5 py-3.5 rounded-xl bg-white/70 backdrop-blur-sm border border-slate-200 text-slate-800 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15 transition-all shadow-sm text-sm';

  return (
    <div className="min-h-[calc(100vh-120px)] flex items-center justify-center animate-in fade-in zoom-in-95 duration-500">
      <div className="glass p-10 rounded-3xl shadow-2xl border border-white/60 w-full max-w-md relative overflow-hidden bg-white/40">
        {/* Decorative blobs */}
        <div className="absolute top-0 left-0 w-40 h-40 rounded-full blur-3xl -ml-14 -mt-14 pointer-events-none" style={{ backgroundColor: 'rgba(16,185,129,0.10)' }} />
        <div className="absolute bottom-0 right-0 w-40 h-40 rounded-full blur-3xl -mr-14 -mb-14 pointer-events-none" style={{ backgroundColor: 'rgba(13,148,136,0.08)' }} />

        {/* Logo mark */}
        <div className="flex justify-center mb-6 relative z-10">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg" style={{ background: 'linear-gradient(135deg, #10b981, #0d9488)' }}>
            <Sparkles size={22} className="text-white" />
          </div>
        </div>

        <h2 className="text-3xl font-extrabold mb-1.5 text-slate-800 text-center relative z-10 tracking-tight">
          Create your account
        </h2>
        <p className="text-center text-slate-500 mb-8 relative z-10 text-sm">Start building standout resumes for free</p>

        {/* Error banner */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-6 relative z-10 text-sm font-medium text-center shadow-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="relative z-10 space-y-5">
          {/* Name */}
          <div>
            <label className="block text-xs font-bold mb-1.5 text-slate-600 uppercase tracking-wide">Full Name</label>
            <input
              type="text"
              className={inputCls}
              value={name}
              onChange={e => setName(e.target.value)}
              required
              placeholder="Jane Doe"
              autoComplete="name"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-bold mb-1.5 text-slate-600 uppercase tracking-wide">Email Address</label>
            <input
              type="email"
              className={inputCls}
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              autoComplete="email"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-bold mb-1.5 text-slate-600 uppercase tracking-wide">Password</label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                className={`${inputCls} pr-12`}
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                minLength={6}
                placeholder="Min. 6 characters"
                autoComplete="new-password"
              />
              <button
                type="button"
                onClick={() => setShowPass(v => !v)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                aria-label={showPass ? 'Hide password' : 'Show password'}
              >
                {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>

            {/* Strength meter */}
            {password && (
              <div className="mt-2.5">
                <div className="flex gap-1 mb-1">
                  {[1, 2, 3, 4, 5].map(i => (
                    <div
                      key={i}
                      className="h-1 flex-1 rounded-full transition-all duration-300"
                      style={{ backgroundColor: i <= strength.score ? strength.color : '#e2e8f0' }}
                    />
                  ))}
                </div>
                <p className="text-xs font-semibold" style={{ color: strength.color || '#94a3b8' }}>
                  {strength.label}
                </p>
              </div>
            )}
          </div>

          {/* Terms checkbox */}
          <div className="flex items-start gap-3 pt-1">
            <input
              id="terms"
              type="checkbox"
              checked={agreed}
              onChange={e => setAgreed(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded border-slate-300 text-emerald-500 focus:ring-emerald-500 cursor-pointer"
            />
            <label htmlFor="terms" className="text-xs text-slate-500 leading-relaxed cursor-pointer">
              I agree to the{' '}
              <span className="text-emerald-600 font-bold">Terms of Service</span> and{' '}
              <span className="text-emerald-600 font-bold">Privacy Policy</span>.
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            id="register-submit"
            disabled={isLoading}
            className="w-full py-4 font-bold rounded-xl text-white text-base tracking-wide shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0 mt-1"
            style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}
          >
            {isLoading ? 'Creating account…' : 'Create Free Account'}
          </button>
        </form>

        <p className="mt-7 text-center text-slate-500 relative z-10 font-medium text-sm">
          Already have an account?{' '}
          <Link to="/login" className="text-emerald-600 font-bold hover:text-emerald-700 transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
