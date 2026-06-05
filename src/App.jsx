import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import Dashboard from './pages/Dashboard';
import Editor from './pages/Editor';
import Login from './pages/Login';
import Register from './pages/Register';
import './index.css';
import { Sparkles, LogOut, User as UserIcon } from 'lucide-react';

function App() {
  const { user, logout } = useContext(AuthContext);

  return (
    <Router>
      <div className="min-h-screen bg-mesh">
        {/* Navbar - fixed at top, full width */}
        <header className="w-full border-b border-slate-200/60 bg-white/60 backdrop-blur-xl shadow-sm z-50 relative">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex justify-between items-center h-20">
            <Link to="/" className="text-3xl font-extrabold text-gradient-primary no-underline tracking-tight">
              ResumeAI
            </Link>
            <div className="flex gap-3 items-center">
              {user ? (
                <>
                  <span className="text-slate-700 font-semibold flex items-center gap-2 bg-white/80 px-4 py-2 rounded-full shadow-sm border border-slate-100">
                    <UserIcon size={17} className="text-green-600" /> {user.name}
                  </span>
                  <Link to="/editor" className="inline-flex items-center justify-center px-5 py-2.5 font-bold rounded-full bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-md hover:-translate-y-0.5 hover:shadow-glow transition-all duration-300 gap-2">
                    <Sparkles size={16} />
                    Create
                  </Link>
                  <button onClick={logout} className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all" title="Logout">
                    <LogOut size={19} />
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-slate-600 font-bold hover:text-green-600 transition-colors px-4 py-2">
                    Log in
                  </Link>
                  <Link to="/register" className="inline-flex items-center justify-center px-5 py-2.5 font-bold rounded-full bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-md hover:-translate-y-0.5 hover:shadow-glow transition-all duration-300">
                    Sign up free
                  </Link>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-16">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/editor" element={<Editor />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
