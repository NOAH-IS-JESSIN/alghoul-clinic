import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import clsx from 'clsx';

const Layout = () => {
  const location = useLocation();
  const isScanner = location.pathname === '/scanner';

  return (
    <div className="min-h-screen bg-background text-primary flex flex-col items-center justify-start overflow-hidden relative">
      <div className={clsx(
        "w-full max-w-md min-h-screen flex flex-col relative",
        isScanner ? "bg-black" : "bg-background"
      )}>
        <main className="flex-1 flex flex-col relative z-10">
          <Outlet />
        </main>
      </div>

      {/* Background grid or subtle texture could go here */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0"
           style={{ backgroundImage: 'linear-gradient(#e5e5e5 1px, transparent 1px), linear-gradient(90deg, #e5e5e5 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>
    </div>
  );
};

export default Layout;
