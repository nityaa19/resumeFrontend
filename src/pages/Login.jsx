import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Sparkles } from 'lucide-react';

export default function Login() {
  const [email,       setEmail]       = useState('');
  const [password,    setPassword]    = useState('');
  const [showPass,    setShowPass]    = useState(false);
  const [error,       setError]       = useState('');
  const [isLoading,   setIsLoading]   = useState(false);
  const { login } = useContext(AuthContext);
  const navigate   = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      await login(email, password);
      navigate('/editor');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password.');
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
        <div className="absolute top-0 right-0 w-40 h-40 rounded-full blur-3xl -mr-14 -mt-14 pointer-events-none" style={{ backgroundColor: 'rgba(16,185,129,0.12)' }} />
        <div className="absolute bottom-0 left-0 w-40 h-40 rounded-full blur-3xl -ml-14 -mb-14 pointer-events-none" style={{ backgroundColor: 'rgba(13,148,136,0.10)' }} />

        {/* Logo mark */}
        <div className="flex justify-center mb-6 relative z-10">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg" style={{ background: 'linear-gradient(135deg, #10b981, #0d9488)' }}>
            <Sparkles size={22} className="text-white" />
          </div>
        </div>

        <h2 className="text-3xl font-extrabold mb-1.5 text-slate-800 text-center relative z-10 tracking-tight">
          Welcome back
        </h2>
        <p className="text-center text-slate-500 mb-8 relative z-10 text-sm">Sign in to access your resumes</p>

        {/* Error banner */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-6 relative z-10 text-sm font-medium text-center shadow-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="relative z-10 space-y-5">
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
                placeholder="••••••••"
                autoComplete="current-password"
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
          </div>

          {/* Submit */}
          <button
            type="submit"
            id="login-submit"
            disabled={isLoading}
            className="w-full py-4 font-bold rounded-xl text-white text-base tracking-wide shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0 mt-2"
            style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}
          >
            {isLoading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <p className="mt-7 text-center text-slate-500 relative z-10 font-medium text-sm">
          Don't have an account?{' '}
          <Link to="/register" className="text-emerald-600 font-bold hover:text-emerald-700 transition-colors">
            Create one free
          </Link>
        </p>
      </div>
    </div>
  );
}
