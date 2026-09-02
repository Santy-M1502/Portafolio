import React from 'react';
import { ResponsePanel } from '../components/layout/ResponsePanel';
import { LineChart, Zap, Code, BookOpen } from 'lucide-react';

export const Metrics: React.FC = () => {
  return (
    <ResponsePanel method="GET" status={200} time="8ms" size="0.4kb" showHeader={true}>
      <div style={{ maxWidth: '800px', margin: '0 auto', paddingTop: 'var(--space-8)' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 'var(--space-6)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <LineChart size={28} color="var(--accent-blue)" />
          Objetivos y Métricas
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-6)' }}>
          
          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: 'var(--space-6)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
              <Zap size={20} color="var(--accent-orange)" />
              <h3 style={{ color: 'var(--text-primary)', fontSize: '1.1rem' }}>Rendimiento</h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 'var(--space-4)' }}>
              Busco especializarme en la optimización de consultas SQL complejas, el manejo de concurrencia y la reducción de latencia en APIs.
            </p>
            <div style={{ backgroundColor: 'var(--bg-primary)', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--accent-orange)' }}>
              "latency_target": "&lt; 50ms"
            </div>
          </div>

          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: 'var(--space-6)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
              <Code size={20} color="var(--accent-green)" />
              <h3 style={{ color: 'var(--text-primary)', fontSize: '1.1rem' }}>Calidad de Código</h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 'var(--space-4)' }}>
              Apunto a escribir código limpio, mantenible y escalable. Quiero profundizar en patrones de diseño, arquitectura hexagonal y testing automatizado.
            </p>
            <div style={{ backgroundColor: 'var(--bg-primary)', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--accent-green)' }}>
              "test_coverage_goal": "&gt; 80%"
            </div>
          </div>

          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: 'var(--space-6)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', gridColumn: '1 / -1' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
              <BookOpen size={20} color="var(--accent-blue)" />
              <h3 style={{ color: 'var(--text-primary)', fontSize: '1.1rem' }}>Aprendizaje Continuo</h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Mi principal métrica de éxito actual es la cantidad de nuevos conceptos que domino cada mes. Desde microservicios con Docker hasta el uso 
              avanzado de git. Quiero integrarme a un equipo donde exista cultura de feedback y mentoría para acelerar mi crecimiento profesional.
            </p>
          </div>

        </div>
      </div>
    </ResponsePanel>
  );
};
