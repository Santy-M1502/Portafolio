import React from 'react';
import { ResponsePanel } from '../components/layout/ResponsePanel';
import homeData from '../data/home.json';
import { User, Code2, Rocket, LineChart, Mail } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <ResponsePanel showHeader={false}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Hero Section */}
        <div className="home-hero" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-12)' }}>
          <div>
            <h1 style={{ fontSize: '3rem', fontWeight: 700, letterSpacing: '-0.03em', color: 'var(--text-primary)' }}>
              {homeData.name} <span style={{ color: 'var(--accent-green)' }}>API</span>
            </h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginTop: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
              {homeData.role} Portfolio
            </p>
            <p style={{ color: 'var(--text-tertiary)', maxWidth: '500px' }}>
              Esta API te permite explorar quién soy, qué proyectos hice y qué tecnologías uso para construir soluciones.
            </p>
            <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-4)', flexWrap: 'wrap', justifyContent: 'inherit' }}>
              <span style={{ backgroundColor: 'var(--accent-green-faded)', color: 'var(--accent-green)', padding: '4px 12px', borderRadius: '16px', fontSize: '0.75rem', fontWeight: 600, border: '1px solid var(--accent-green)' }}>ONLINE</span>
              <span style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-secondary)', padding: '4px 12px', borderRadius: '16px', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>v1.0.0</span>
              <span style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-secondary)', padding: '4px 12px', borderRadius: '16px', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>REST</span>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div style={{ marginBottom: 'var(--space-12)' }}>
          <h2 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: 'var(--space-4)', fontWeight: 500 }}>¿Qué podés encontrar?</h2>
          <div className="features-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 'var(--space-4)' }}>
            
            {[
              { icon: User, title: 'Sobre mí', desc: 'Conocé mi historia, formación y enfoque profesional.' },
              { icon: Code2, title: 'Proyectos', desc: 'Explorá los proyectos que construí y las tecnologías usadas.' },
              { icon: Rocket, title: 'Tecnologías', desc: 'Las herramientas y stacks con los que trabajo.' },
              { icon: LineChart, title: 'Experiencia', desc: 'Mi recorrido profesional y aprendizajes.' },
              { icon: Mail, title: 'Contacto', desc: 'Enviame un mensaje. ¡Hablemos!' }
            ].map((feature, i) => (
              <div key={i} style={{ backgroundColor: 'var(--bg-secondary)', padding: 'var(--space-6)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', textAlign: 'center' }}>
                <div style={{ width: '48px', height: '48px', margin: '0 auto var(--space-4)', backgroundColor: 'var(--bg-tertiary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <feature.icon size={24} color="var(--accent-green)" />
                </div>
                <h3 style={{ color: 'var(--text-primary)', fontSize: '1rem', marginBottom: 'var(--space-2)' }}>{feature.title}</h3>
                <p style={{ color: 'var(--text-tertiary)', fontSize: '0.8rem', lineHeight: '1.4' }}>{feature.desc}</p>
              </div>
            ))}
            
          </div>
        </div>

        {/* Endpoints List */}
        <div style={{ marginBottom: 'var(--space-12)' }}>
          <h2 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: 'var(--space-4)', fontWeight: 500 }}>Endpoints disponibles</h2>
          <div style={{ backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
            {[
              { method: 'GET', path: '/', desc: 'Información general de la API' },
              { method: 'GET', path: '/about', desc: 'Información personal y profesional' },
              { method: 'GET', path: '/projects', desc: 'Lista de proyectos con detalles' },
              { method: 'GET', path: '/skills', desc: 'Tecnologías y herramientas' },
              { method: 'GET', path: '/experience', desc: 'Experiencia laboral y educación' },
              { method: 'POST', path: '/contact', desc: 'Enviar mensaje de contacto' },
            ].map((ep, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', padding: 'var(--space-4)', borderBottom: '1px solid var(--border-color)', gap: 'var(--space-4)' }}>
                <span style={{ 
                  backgroundColor: ep.method === 'GET' ? 'var(--accent-green-faded)' : 'var(--accent-orange-faded)',
                  color: ep.method === 'GET' ? 'var(--accent-green)' : 'var(--accent-orange)',
                  padding: '4px 12px', borderRadius: '4px', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 600,
                  width: '60px', textAlign: 'center', flexShrink: 0
                }}>{ep.method}</span>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-primary)', flex: 1 }}>{ep.path}</span>
                <span className="endpoint-row-desc" style={{ color: 'var(--text-tertiary)', fontSize: '0.875rem', flex: 2 }}>{ep.desc}</span>
                <span className="endpoint-row-status" style={{ color: ep.method === 'GET' ? 'var(--accent-green)' : 'var(--accent-orange)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                  {ep.method === 'GET' ? '200 OK' : '201 Created'}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </ResponsePanel>
  );
};
