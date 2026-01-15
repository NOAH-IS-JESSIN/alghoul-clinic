import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const AccessGranted = () => {
  const navigate = useNavigate();
  const [timer, setTimer] = useState(10);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          navigate('/');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [navigate]);

  return (
    <div className="flex-1 bg-background flex flex-col items-center justify-center relative overflow-hidden">

      {/* Pulse Animation */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-64 h-64 border border-primary/20 rounded-full animate-pulse-slow"></div>
        <div className="absolute w-48 h-48 border border-primary/10 rounded-full animate-pulse-slow delay-150"></div>
      </div>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 text-center space-y-6"
      >
        <div className="space-y-2">
          <h1 className="font-display text-3xl font-bold tracking-widest text-primary">ACCESS GRANTED</h1>
          <p className="text-[10px] uppercase tracking-[0.3em] text-success">Identity Verified</p>
        </div>

        <div className="text-6xl font-display font-light text-primary tabular-nums">
          00:{timer.toString().padStart(2, '0')}
        </div>

        <p className="text-secondary text-[10px] uppercase tracking-wider max-w-[200px] mx-auto leading-relaxed">
          Proceed to gate immediately. Session closes in {timer}s.
        </p>
      </motion.div>
    </div>
  );
};

export default AccessGranted;
