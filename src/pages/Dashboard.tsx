import React, { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Scan, CreditCard, ChevronRight, Activity, MapPin } from 'lucide-react';

const Dashboard = () => {
  const { user, profile, fetchProfile } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      fetchProfile();
    }
  }, [user]);

  if (!user || !profile) return <div className="flex-1 flex items-center justify-center text-accent tracking-widest text-xs">INITIALIZING...</div>;

  return (
    <div className="flex-1 flex flex-col p-6 space-y-8">
      {/* Header */}
      <header className="flex justify-between items-start pt-4">
        <div>
          <h2 className="text-xs uppercase tracking-widest text-secondary mb-1">Operative</h2>
          <h1 className="font-display text-xl tracking-wider text-primary">{user.username.toUpperCase()}</h1>
        </div>
        <div className="text-right">
          <h2 className="text-xs uppercase tracking-widest text-secondary mb-1">Rank</h2>
          <div className="flex items-center justify-end gap-2 text-primary">
            <Activity className="w-3 h-3" />
            <span className="font-display text-sm tracking-wider">{profile.rank.toUpperCase()}</span>
          </div>
        </div>
      </header>

      {/* Wallet Card */}
      <section className="bg-surface/30 border border-border p-6 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <CreditCard className="w-24 h-24 transform rotate-12" />
        </div>

        <div className="relative z-10 space-y-1">
          <h3 className="text-[10px] uppercase tracking-[0.2em] text-secondary">Wallet Balance</h3>
          <div className="flex items-baseline gap-1">
            <span className="font-display text-4xl font-light text-primary">{profile.wallet_balance}</span>
            <span className="text-sm text-accent font-medium">JOD</span>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-white/5 flex justify-between items-center">
          <div className="space-y-1">
             <div className="text-[10px] uppercase tracking-widest text-secondary">XP Progress</div>
             <div className="w-32 h-1 bg-background rounded-full overflow-hidden">
               <div
                 className="h-full bg-primary/70 rounded-full"
                 style={{ width: `${Math.min((profile.xp % 1000) / 10, 100)}%` }}
               ></div>
             </div>
          </div>
          <span className="font-mono text-xs text-accent">{profile.xp} XP</span>
        </div>
      </section>

      {/* Action Area */}
      <section className="flex-1 flex flex-col justify-end pb-8 space-y-4">
        <button
          onClick={() => navigate('/scanner')}
          className="w-full group relative overflow-hidden bg-primary text-background py-6 px-4 flex items-center justify-between transition-all hover:bg-white"
        >
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>

          <div className="relative z-10 flex items-center gap-4">
            <div className="p-2 bg-background/10 rounded-sm">
              <Scan className="w-6 h-6" />
            </div>
            <div className="text-left">
              <div className="font-display text-lg font-bold tracking-wider">SCAN TO ENTER</div>
              <div className="text-[10px] uppercase tracking-widest opacity-70">Initialize Access Sequence</div>
            </div>
          </div>

          <ChevronRight className="relative z-10 w-5 h-5 opacity-50 group-hover:translate-x-1 transition-transform" />
        </button>

        <button className="w-full bg-surface/20 border border-border text-secondary py-4 px-4 flex items-center justify-center gap-2 hover:bg-surface/40 transition-colors">
          <MapPin className="w-4 h-4" />
          <span className="text-xs uppercase tracking-[0.15em]">Locate Gyms</span>
        </button>
      </section>
    </div>
  );
};

export default Dashboard;
