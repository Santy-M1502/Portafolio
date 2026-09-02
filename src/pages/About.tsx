import React from 'react';
import { ResponsePanel } from '../components/layout/ResponsePanel';
import { JSONViewer } from '../components/ui/JSONViewer';
import homeData from '../data/home.json';
import { MapPin, GraduationCap, Code } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <ResponsePanel method="GET" status={200} time="12ms" size="0.8kb" showHeader={true}>
      <div className="responsive-flex" style={{ display: 'flex', gap: 'var(--space-6)', height: '100%', alignItems: 'flex-start' }}>
        
        {/* Left Column: JSON Data */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', minWidth: 0, width: '100%' }}>
          <div style={{ display: 'flex', gap: 'var(--space-4)', borderBottom: '1px solid var(--border-color)', paddingBottom: 'var(--space-2)' }}>
            <span style={{ color: 'var(--accent-green)', fontWeight: 600, borderBottom: '2px solid var(--accent-green)', paddingBottom: 'var(--space-2)' }}>RESPONSE</span>
          </div>
          <div style={{ flex: 1 }}>
            <JSONViewer data={homeData} />
          </div>
        </div>

        {/* Right Column: Visual Profile */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', overflowY: 'auto', minWidth: 0, width: '100%' }}>
          <h3 style={{ color: 'var(--text-primary)', fontSize: '1rem', fontWeight: 500 }}>Perfil</h3>
          
          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: 'var(--space-6)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', textAlign: 'center' }}>
            <div style={{ width: '96px', height: '96px', margin: '0 auto var(--space-4)', borderRadius: '50%', border: '2px solid var(--accent-green)', overflow: 'hidden' }}>
              <img src="/yo.jpg" alt={homeData.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <h4 style={{ color: 'var(--text-primary)', fontSize: '1.25rem', fontWeight: 600 }}>{homeData.name}</h4>
            <p style={{ color: 'var(--accent-green)', fontSize: '0.875rem', marginBottom: 'var(--space-4)' }}>{homeData.role}</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', textAlign: 'left', marginTop: 'var(--space-6)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
                <MapPin size={18} color="var(--text-secondary)" style={{ marginTop: '2px' }} />
                <div>
                  <span style={{ display: 'block', color: 'var(--text-secondary)', fontSize: '0.75rem', textTransform: 'uppercase' }}>Ubicación</span>
                  <span style={{ color: 'var(--text-primary)', fontSize: '0.875rem' }}>{homeData.location}</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
                <GraduationCap size={18} color="var(--text-secondary)" style={{ marginTop: '2px' }} />
                <div>
                  <span style={{ display: 'block', color: 'var(--text-secondary)', fontSize: '0.75rem', textTransform: 'uppercase' }}>Educación</span>
                  <span style={{ color: 'var(--text-primary)', fontSize: '0.875rem' }}>{homeData.education}</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
                <Code size={18} color="var(--text-secondary)" style={{ marginTop: '2px' }} />
                <div>
                  <span style={{ display: 'block', color: 'var(--text-secondary)', fontSize: '0.75rem', textTransform: 'uppercase' }}>Enfoque</span>
                  <span style={{ color: 'var(--text-primary)', fontSize: '0.875rem' }}>{homeData.focus}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </ResponsePanel>
  );
};
