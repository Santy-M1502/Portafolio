import React from 'react';
import { ResponsePanel } from '../components/layout/ResponsePanel';
import { CheckCircle2, Coffee, Target, ArrowRight } from 'lucide-react';

export const Status: React.FC = () => {
  return (
    <ResponsePanel method="GET" status={200} time="4ms" size="0.2kb" showHeader={true}>
      <div style={{ maxWidth: '800px', margin: '0 auto', paddingTop: 'var(--space-8)' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 'var(--space-6)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <span style={{ position: 'relative', display: 'flex', width: '12px', height: '12px' }}>
            <span style={{ animation: 'ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite', position: 'absolute', width: '100%', height: '100%', borderRadius: '50%', backgroundColor: 'var(--accent-green)', opacity: 0.75 }}></span>
            <span style={{ position: 'relative', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'var(--accent-green)' }}></span>
          </span>
          System Status & Availability
        </h2>

        <div style={{ display: 'grid', gap: 'var(--space-6)' }}>
          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: 'var(--space-6)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-4)' }}>
              <div style={{ backgroundColor: 'var(--accent-green-faded)', padding: '12px', borderRadius: '50%' }}>
                <CheckCircle2 size={24} color="var(--accent-green)" />
              </div>
              <div>
                <h3 style={{ color: 'var(--text-primary)', fontSize: '1.1rem', marginBottom: 'var(--space-2)' }}>Disponible para trabajar</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  Actualmente estoy buscando activamente mi primera oportunidad laboral formal como Desarrollador Backend Trainee o Junior. 
                  Tengo disponibilidad full-time y muchas ganas de sumarme a un equipo donde pueda aprender y aportar valor desde el primer día.
                </p>
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: 'var(--space-6)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-4)' }}>
              <div style={{ backgroundColor: 'var(--bg-tertiary)', padding: '12px', borderRadius: '50%' }}>
                <Coffee size={24} color="var(--text-secondary)" />
              </div>
              <div>
                <h3 style={{ color: 'var(--text-primary)', fontSize: '1.1rem', marginBottom: 'var(--space-2)' }}>Ocupación actual</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  Actualmente me encuentro trabajando como cajero en una cafetería. Esta experiencia me ayuda a desarrollar habilidades blandas clave 
                  como la atención al cliente, resolución de problemas bajo presión y trabajo en equipo, mientras continúo formándome como desarrollador en mi tiempo libre.
                </p>
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: 'var(--space-6)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--accent-blue)' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-4)' }}>
              <div style={{ backgroundColor: 'rgba(59, 130, 246, 0.15)', padding: '12px', borderRadius: '50%' }}>
                <Target size={24} color="var(--accent-blue)" />
              </div>
              <div>
                <h3 style={{ color: 'var(--text-primary)', fontSize: '1.1rem', marginBottom: 'var(--space-2)' }}>Lo que busco</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  Mi objetivo es encontrar una empresa que valore el potencial, la proactividad y el aprendizaje continuo. Busco un entorno 
                  donde pueda aplicar mis conocimientos en Java, Node.js y bases de datos, enfrentando desafíos técnicos reales.
                </p>
              </div>
            </div>
          </div>
        </div>

        <style>
          {`
            @keyframes ping {
              75%, 100% {
                transform: scale(2.5);
                opacity: 0;
              }
            }
          `}
        </style>
      </div>
    </ResponsePanel>
  );
};
