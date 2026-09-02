import React, { useState } from 'react';
import { ResponsePanel } from '../components/layout/ResponsePanel';
import { JSONViewer } from '../components/ui/JSONViewer';
import projectsData from '../data/projects.json';
import { ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';

export const Projects: React.FC = () => {
  const [selectedProjectId, setSelectedProjectId] = useState(projectsData[0].id);
  const selectedProject = projectsData.find(p => p.id === selectedProjectId) || projectsData[0];

  const currentIndex = projectsData.findIndex(p => p.id === selectedProjectId);
  const goNext = () => {
    const nextIndex = (currentIndex + 1) % projectsData.length;
    setSelectedProjectId(projectsData[nextIndex].id);
  };
  const goPrev = () => {
    const prevIndex = (currentIndex - 1 + projectsData.length) % projectsData.length;
    setSelectedProjectId(projectsData[prevIndex].id);
  };

  return (
    <ResponsePanel method="GET" status={200} time="148ms" size="4.2kb" showHeader={true}>
      <div className="responsive-flex" style={{ display: 'flex', gap: 'var(--space-6)', height: '100%', alignItems: 'flex-start' }}>
        
        {/* Left Column: JSON */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', minWidth: 0, width: '100%' }}>
          <div style={{ display: 'flex', gap: 'var(--space-4)', borderBottom: '1px solid var(--border-color)', paddingBottom: 'var(--space-2)' }}>
            <span style={{ color: 'var(--accent-green)', fontWeight: 600, borderBottom: '2px solid var(--accent-green)', paddingBottom: 'var(--space-2)' }}>RESPONSE</span>
          </div>
          
          <div className="json-viewer-wrapper">
            <JSONViewer data={selectedProject} />
          </div>

          {/* Resource Endpoints */}
          <div style={{ marginTop: 'var(--space-4)' }}>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: 'var(--space-4)', fontSize: '1rem', fontWeight: 500 }}>Endpoints del recurso</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {[
                { method: 'GET', path: '/projects', desc: 'Lista todos los proyectos', status: '200 OK' },
                { method: 'GET', path: `/projects/${selectedProject.id}`, desc: 'Proyecto actual', status: '200 OK' },
              ].map((ep, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', backgroundColor: 'var(--bg-secondary)', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', gap: 'var(--space-4)' }}>
                  <span style={{ 
                    backgroundColor: 'var(--accent-green-faded)',
                    color: 'var(--accent-green)',
                    padding: '2px 8px', borderRadius: '4px', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 600, flexShrink: 0
                  }}>GET</span>
                  <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-primary)', fontSize: '0.85rem', flex: 1 }}>{ep.path}</span>
                  <span className="endpoint-row-desc" style={{ color: 'var(--text-tertiary)', fontSize: '0.8rem', flex: 1 }}>{ep.desc}</span>
                  <span className="endpoint-row-status" style={{ color: 'var(--accent-green)', fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>{ep.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Visual Dashboard */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', overflowY: 'auto', minWidth: 0, width: '100%' }}>
          
          {/* Project Selector */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
            <h3 style={{ color: 'var(--text-primary)', fontSize: '1rem', fontWeight: 500 }}>Detalle del Proyecto</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <button onClick={goPrev} style={{ color: 'var(--text-secondary)', padding: '4px', backgroundColor: 'var(--bg-tertiary)', borderRadius: '4px', display: 'flex', alignItems: 'center' }}><ChevronLeft size={16} /></button>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{currentIndex + 1}/{projectsData.length}</span>
              <button onClick={goNext} style={{ color: 'var(--text-secondary)', padding: '4px', backgroundColor: 'var(--bg-tertiary)', borderRadius: '4px', display: 'flex', alignItems: 'center' }}><ChevronRight size={16} /></button>
            </div>
          </div>
          
          {/* Project Card */}
          <div style={{ backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
            {/* Project Image */}
            <div style={{ width: '100%', height: '220px', backgroundColor: 'var(--bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img 
                src={selectedProject.image} 
                alt={selectedProject.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
            </div>
            
            <div style={{ padding: 'var(--space-6)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-2)', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                <h4 style={{ color: 'var(--text-primary)', fontSize: '1.25rem', fontWeight: 600 }}>{selectedProject.title}</h4>
                <span style={{ backgroundColor: 'var(--accent-green-faded)', color: 'var(--accent-green)', padding: '2px 10px', borderRadius: '12px', fontSize: '0.7rem', fontWeight: 600 }}>{selectedProject.status}</span>
              </div>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontFamily: 'var(--font-mono)' }}>{selectedProject.type}</span>
              
              <p style={{ color: 'var(--text-tertiary)', fontSize: '0.85rem', lineHeight: '1.6', marginTop: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
                {selectedProject.description}
              </p>
              
              {/* Technologies */}
              <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap', marginBottom: 'var(--space-4)' }}>
                {selectedProject.technologies.map((tech, i) => (
                  <span key={i} style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-primary)', padding: '4px 10px', borderRadius: '4px', fontSize: '0.75rem', border: '1px solid var(--border-color)' }}>{tech}</span>
                ))}
              </div>
              
              {/* Architecture badge */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
                <span style={{ color: 'var(--text-tertiary)', fontSize: '0.8rem' }}>Architecture:</span>
                <span style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--accent-blue)', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>{selectedProject.architecture}</span>
              </div>

              {/* Link */}
              <a href={selectedProject.link} target="_blank" rel="noreferrer" style={{ color: 'var(--accent-blue)', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                Ver proyecto <ExternalLink size={12} />
              </a>
            </div>
          </div>

          {/* Project Dots Navigation */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '6px' }}>
            {projectsData.map((p, i) => (
              <button 
                key={p.id}
                onClick={() => setSelectedProjectId(p.id)}
                style={{ 
                  width: selectedProjectId === p.id ? '20px' : '8px', 
                  height: '8px', 
                  borderRadius: '4px', 
                  backgroundColor: selectedProjectId === p.id ? 'var(--accent-green)' : 'var(--bg-tertiary)',
                  transition: 'all 0.3s ease'
                }} 
              />
            ))}
          </div>

        </div>
      </div>
    </ResponsePanel>
  );
};
