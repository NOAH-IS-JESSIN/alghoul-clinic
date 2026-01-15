import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Fingerprint } from 'lucide-react';

const Login = () => {
  const [username, setUsername] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(username);
    navigate('/');
  };

  return (
    <div className="flex-1 flex flex-col justify-center items-center p-8 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="font-display text-4xl font-bold tracking-widest text-primary">IRON ATLAS</h1>
        <p className="text-accent text-sm tracking-widest uppercase">Access Control System</p>
      </div>

      <div className="w-full max-w-xs space-y-8">
        <div className="bg-surface/50 border border-border p-6 rounded-none backdrop-blur-sm relative group">
          <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary/50"></div>
          <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary/50"></div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-secondary block">Identity</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-background border-b border-border focus:border-primary text-primary py-2 outline-none font-mono text-lg transition-colors"
                placeholder="USERNAME"
                autoFocus
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary/10 hover:bg-primary/20 border border-primary/30 text-primary py-4 text-xs uppercase tracking-[0.2em] font-medium transition-all hover:tracking-[0.3em] flex items-center justify-center gap-2"
            >
              <Fingerprint className="w-4 h-4" />
              Authenticate
            </button>
          </form>
        </div>
      </div>

      <div className="absolute bottom-8 text-center space-y-2 opacity-50">
        <ShieldCheck className="w-6 h-6 mx-auto text-accent" />
        <p className="text-[10px] uppercase tracking-widest text-secondary">Secured Terminal</p>
      </div>
    </div>
  );
};

export default Login;
