import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { X, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

const Scanner = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [scanning, setScanning] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Mock scanning process
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (scanning) {
      timeout = setTimeout(() => {
        handleScanSuccess();
      }, 2000); // Simulate 2s scan time
    }
    return () => clearTimeout(timeout);
  }, [scanning]);

  const handleScanSuccess = async () => {
    setScanning(false);
    if (!user) {
        setError("User not authenticated");
        return;
    }

    try {
      // Mock GPS
      const lat = 31.9539;
      const lon = 35.9106;

      const response = await api.post('/check-in', {
        // user_id is now inferred from token/header
        gym_id: 1,
        latitude: lat,
        longitude: lon,
        device_id: user.device_id
      });

      if (response.data.status === 'ACCESS_GRANTED') {
        navigate('/access-granted');
      } else {
        setError(response.data.status);
      }
    } catch (err: any) {
      console.error(err);
      if (err.response) {
         setError(err.response.data.status || 'ERROR');
      } else {
         setError('CONNECTION_FAILED');
      }
    }
  };

  return (
    <div className="flex-1 bg-black relative flex flex-col items-center justify-center">
      {/* Camera Viewfinder Mock */}
      <div className="absolute inset-0 bg-neutral-900/50 flex flex-col items-center justify-center">
        {/* Helper text */}
        <div className="absolute top-20 text-center space-y-2">
           <p className="text-primary font-display tracking-widest text-sm">SCANNING TARGET</p>
           <p className="text-secondary text-[10px] uppercase tracking-wider">Align QR Code within frame</p>
        </div>

        {/* Scanner Frame */}
        <div className="relative w-64 h-64 border border-primary/20 bg-transparent">
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary"></div>
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary"></div>
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-primary"></div>
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary"></div>

          <motion.div
            className="absolute left-0 right-0 h-0.5 bg-primary/50 shadow-[0_0_15px_rgba(229,229,229,0.5)]"
            animate={{ top: ['0%', '100%', '0%'] }}
            transition={{ duration: 3, ease: "linear", repeat: Infinity }}
          />
        </div>

        {/* Error Overlay */}
        {error && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-20 space-y-4">
             <AlertTriangle className="w-12 h-12 text-danger" />
             <div className="text-center">
               <h3 className="font-display text-danger text-xl tracking-widest">{error}</h3>
               <p className="text-secondary text-xs mt-2 uppercase">Access Denied</p>
             </div>
             <button
               onClick={() => { setError(null); setScanning(true); }}
               className="mt-8 px-8 py-3 border border-border text-primary text-xs uppercase tracking-widest hover:bg-white/5"
             >
               Retry
             </button>
          </div>
        )}
      </div>

      <button
        onClick={() => navigate('/')}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 p-4 bg-black/50 border border-white/10 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-all"
      >
        <X className="w-6 h-6" />
      </button>
    </div>
  );
};

export default Scanner;
