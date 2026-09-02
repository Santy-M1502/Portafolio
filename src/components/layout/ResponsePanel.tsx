import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { StatusBadge } from '../ui/StatusBadge';
import { useLocation } from 'react-router-dom';

interface ResponsePanelProps {
  children: React.ReactNode;
  method?: string;
  status?: number;
  time?: string;
  size?: string;
  showHeader?: boolean;
}

export const ResponsePanel: React.FC<ResponsePanelProps> = ({ 
  children, 
  method = 'GET',
  status = 200,
  time = '148ms',
  size = '1.2kb',
  showHeader = true
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    setIsLoading(true);
    const latency = Math.floor(Math.random() * 300) + 200;
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, latency);
    
    return () => clearTimeout(timer);
  }, [location.pathname]);

  const getStatusType = (code: number) => {
    if (code >= 200 && code < 300) return 'success';
    if (code >= 400 && code < 500) return 'warning';
    return 'error';
  };

  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      backgroundColor: 'var(--bg-primary)'
    }}>
      {showHeader && (
        <div style={{
          padding: 'var(--space-4) var(--space-6)',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: 'var(--bg-primary)',
          fontFamily: 'var(--font-ui)'
        }}>
          <div>
            <span style={{ 
              color: method === 'GET' ? 'var(--accent-green)' : 'var(--accent-orange)', 
              fontWeight: 700,
              fontSize: '1.5rem',
              marginRight: 'var(--space-3)'
            }}>{method}</span>
            <span style={{ color: 'var(--text-primary)', fontSize: '1.5rem', fontWeight: 600 }}>
              {location.pathname}
            </span>
          </div>
          
          <div className="responsive-hide" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-6)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <StatusBadge 
                status={isLoading ? 'warning' : getStatusType(status)} 
                text={isLoading ? 'FETCHING' : `${status} OK`} 
                pulse={isLoading}
              />
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Success</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
               <span style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}>{isLoading ? '--' : time}</span>
               <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Response Time</span>
            </div>
          </div>
        </div>
      )}

      <div style={{ flex: 1, overflowY: 'auto' }}>
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)', padding: 'var(--space-8)' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                <span style={{ display: 'inline-block', width: '2px', height: '16px', backgroundColor: 'var(--accent-green)', animation: 'blink 1s step-end infinite' }} />
                Fetching resources...
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              style={{ height: '100%', padding: 'var(--space-6)' }}
            >
              {children}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
