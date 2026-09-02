import React from 'react';
import { ResponsePanel } from '../components/layout/ResponsePanel';
import { JSONViewer } from '../components/ui/JSONViewer';
import experienceData from '../data/experience.json';
import { Briefcase } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <ResponsePanel method="GET" status={200} time="89ms" size="2.4kb" showHeader={true}>
      <div className="responsive-flex" style={{ display: 'flex', gap: 'var(--space-6)', height: '100%', alignItems: 'flex-start' }}>
        
        {/* Left Column: JSON Data */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', minWidth: 0, width: '100%' }}>
          <div style={{ display: 'flex', gap: 'var(--space-4)', borderBottom: '1px solid var(--border-color)', paddingBottom: 'var(--space-2)' }}>
            <span style={{ color: 'var(--accent-green)', fontWeight: 600, borderBottom: '2px solid var(--accent-green)', paddingBottom: 'var(--space-2)' }}>RESPONSE</span>
          </div>
          <div style={{ flex: 1 }}>
            <JSONViewer data={experienceData} />
          </div>
        </div>

        {/* Right Column: Timeline Dashboard */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', overflowY: 'auto', minWidth: 0, width: '100%' }}>
          <h3 style={{ color: 'var(--text-primary)', fontSize: '1rem', fontWeight: 500 }}>Línea de tiempo</h3>
          
          <div style={{ position: 'relative', paddingLeft: 'var(--space-4)' }}>
            {/* Timeline Line */}
            <div style={{ position: 'absolute', left: '7px', top: '10px', bottom: '0', width: '2px', backgroundColor: 'var(--border-color)' }}></div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
              {experienceData.map((exp, i) => (
                <div key={exp.id} style={{ position: 'relative' }}>
                  {/* Timeline Dot */}
                  <div style={{ position: 'absolute', left: 'calc(-1 * var(--space-4) - 4px)', top: '4px', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: i === 0 ? 'var(--accent-green)' : 'var(--bg-tertiary)', border: '2px solid var(--bg-primary)' }}></div>
                  
                  <div style={{ backgroundColor: 'var(--bg-secondary)', padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
                      <Briefcase size={16} color="var(--text-secondary)" />
                      <h4 style={{ color: 'var(--text-primary)', fontSize: '1rem', fontWeight: 600 }}>{exp.role}</h4>
                    </div>
                    <p style={{ color: 'var(--accent-green)', fontSize: '0.85rem', marginBottom: 'var(--space-1)' }}>{exp.company}</p>
                    <p style={{ color: 'var(--text-tertiary)', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', marginBottom: 'var(--space-3)' }}>{exp.period}</p>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: '1.5', marginBottom: 'var(--space-3)' }}>{exp.description}</p>
                    
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                      {exp.technologies.map((tech, j) => (
                        <span key={j} style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-primary)', padding: '2px 8px', borderRadius: '12px', fontSize: '0.7rem' }}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </ResponsePanel>
  );
};
