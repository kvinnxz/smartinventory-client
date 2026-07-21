import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Lock, User, Eye, EyeOff, Sparkles, ArrowRight, ShieldCheck, Sun, Moon } from 'lucide-react';

interface LoginViewProps {
  toggleTheme?: () => void;
  theme?: 'light' | 'dark';
}

const LoginView: React.FC<LoginViewProps> = ({ toggleTheme, theme }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as any)?.from?.pathname || '/';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('Por favor completa todos los campos');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await login({ username, password });
      navigate(from, { replace: true });
    } catch (err: any) {
      console.error(err);
      setError(err?.response?.data?.message || 'Error al iniciar sesión. Verifique sus credenciales.');
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemoAdmin = () => {
    setUsername('admin@trendstore.com');
    setPassword('admin123');
    setError(null);
  };

  const handleFillDemoUser = () => {
    setUsername('usuario@trendstore.com');
    setPassword('user123');
    setError(null);
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-slate-50 dark:bg-[#0b0f19] text-slate-800 dark:text-slate-100 overflow-hidden transition-colors duration-300 px-4 py-12">
      {/* Elementos decorativos de fondo */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-gradient-to-br from-amber-400/20 via-orange-500/20 to-rose-500/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-gradient-to-tr from-amber-500/15 via-rose-500/20 to-purple-500/10 blur-3xl pointer-events-none" />

      {/* Botón de cambio de tema si se pasa como prop */}
      {toggleTheme && (
        <button
          onClick={toggleTheme}
          type="button"
          className="absolute top-6 right-6 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800/60 bg-white/80 dark:bg-[#161b26]/80 backdrop-blur-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer z-10"
          aria-label="Alternar tema"
        >
          {theme === 'dark' ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} className="text-slate-600" />}
        </button>
      )}

      <div className="relative w-full max-w-md animate-fade-in-up">
        {/* Contenedor Principal con efecto Glassmorphism */}
        <div className="rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-[#161b26]/90 backdrop-blur-xl p-8 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.1)] dark:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)]">
          
          {/* Header de Marca */}
          <div className="text-center space-y-2 mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-rose-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-xs font-extrabold uppercase tracking-widest">
              <Sparkles size={14} className="animate-pulse" />
              Trend Store System
            </div>
            
            <div className="leading-none pt-2">
              <h1 className="font-black tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500 text-3xl">
                No Es Shein,
              </h1>
              <h2 className="font-black tracking-tighter uppercase text-slate-900 dark:text-white text-xl">
                Pero Casi
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Ingresa tus credenciales para acceder al panel de gestión inteligente
            </p>
          </div>

          {/* Banner de error */}
          {error && (
            <div className="mb-6 rounded-2xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 p-4 text-xs text-rose-600 dark:text-rose-400 flex items-start gap-3 animate-fade-in">
              <div className="p-1 rounded-lg bg-rose-100 dark:bg-rose-500/20 flex-shrink-0">
                <ShieldCheck size={16} />
              </div>
              <p className="font-medium pt-0.5">{error}</p>
            </div>
          )}

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
                Usuario / Correo
              </label>
              <div className="relative flex items-center">
                <div className="absolute left-3.5 text-slate-400">
                  <User size={18} />
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  placeholder="ej. admin@trendstore.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-slate-900 dark:text-slate-100 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
                Contraseña
              </label>
              <div className="relative flex items-center">
                <div className="absolute left-3.5 text-slate-400">
                  <Lock size={18} />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-11 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-slate-900 dark:text-slate-100 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer p-1"
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Botón de Enviar */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-white font-extrabold text-sm shadow-[0_10px_25px_rgba(251,146,60,0.3)] hover:shadow-[0_15px_30px_rgba(251,146,60,0.4)] active:scale-[0.98] transition-all duration-300 disabled:opacity-70 cursor-pointer"
            >
              {loading ? (
                <>
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  <span>Iniciando sesión...</span>
                </>
              ) : (
                <>
                  <span>Ingresar al Sistema</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* Botones de Relleno Rápido Demo (Admin y Usuario) */}
          <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800/80 text-center space-y-2">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Probar accesos rápidos:</p>
            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={handleFillDemoAdmin}
                className="px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 text-xs font-bold transition cursor-pointer inline-flex items-center gap-1.5 border border-amber-500/20"
              >
                <Sparkles size={13} />
                <span>Demo Admin</span>
              </button>
              <button
                type="button"
                onClick={handleFillDemoUser}
                className="px-3 py-1.5 rounded-lg bg-slate-500/10 hover:bg-slate-500/20 text-slate-600 dark:text-slate-300 text-xs font-bold transition cursor-pointer inline-flex items-center gap-1.5 border border-slate-500/20"
              >
                <User size={13} />
                <span>Demo Usuario</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-[11px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider mt-6">
          © {new Date().getFullYear()} SmartInventory Client — No Es Shein, Pero Casi
        </p>
      </div>
    </div>
  );
};

export default LoginView;
