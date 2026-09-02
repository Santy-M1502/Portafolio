import React from 'react';
import { NavLink } from 'react-router-dom';
import { Mail, ExternalLink, Rocket, User, FolderGit2, Cpu, History, Send, LineChart, Activity, ShieldCheck } from 'lucide-react';

const Github = ({ size = 16, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 9 18v4"></path>
  </svg>
);

const Linkedin = ({ size = 16, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const endpoints = [
  { path: '/', method: 'GET', label: '/', title: 'Inicio', icon: User },
  { path: '/about', method: 'GET', label: '/about', title: 'Sobre mí', icon: User },
  { path: '/projects', method: 'GET', label: '/projects', title: 'Proyectos', icon: FolderGit2 },
  { path: '/skills', method: 'GET', label: '/skills', title: 'Tecnologías', icon: Cpu },
  { path: '/experience', method: 'GET', label: '/experience', title: 'Experiencia', icon: History },
  { path: '/contact', method: 'POST', label: '/contact', title: 'Contacto', icon: Send },
];

const others = [
  { path: '/status', method: 'GET', label: '/status', title: 'Estado', icon: ShieldCheck },
  { path: '/metrics', method: 'GET', label: '/metrics', title: 'Métricas', icon: LineChart }
];

export const Sidebar: React.FC = () => {
  const NavItem = ({ item }: { item: any }) => (
    <NavLink
      to={item.path}
      title={item.title}
      className="responsive-icon-center"
      style={({ isActive }) => ({
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 'var(--space-2) var(--space-3)',
        borderRadius: 'var(--radius-sm)',
        color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
        backgroundColor: isActive ? 'var(--bg-hover)' : 'transparent',
        transition: 'all 0.2s ease',
        textDecoration: 'none',
        marginBottom: '4px'
      })}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
        {/* On desktop show method badge, on mobile show icon */}
        <span className="responsive-hide" style={{
          color: item.method === 'GET' ? 'var(--accent-green)' : 'var(--accent-orange)',
          fontWeight: 600,
          fontSize: '0.75rem',
          fontFamily: 'var(--font-mono)',
          backgroundColor: item.method === 'GET' ? 'var(--accent-green-faded)' : 'var(--accent-orange-faded)',
          padding: '2px 6px',
          borderRadius: '4px'
        }}>
          {item.method}
        </span>
        <span style={{ display: 'none' }} className="responsive-icon">
          <item.icon size={20} color={item.method === 'GET' ? 'var(--accent-green)' : 'var(--accent-orange)'} />
        </span>
        <span className="responsive-hide" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>{item.label}</span>
      </div>
      <span className="responsive-hide" style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>{item.title}</span>
    </NavLink>
  );

  return (
    <aside className="responsive-sidebar" style={{
      width: '280px',
      height: '100%',
      backgroundColor: 'var(--bg-secondary)',
      borderRight: '1px solid var(--border-color)',
      display: 'flex',
      flexDirection: 'column',
      overflowY: 'auto',
      transition: 'width 0.3s ease'
    }}>
      {/* Additional CSS specifically for Sidebar internal toggle */}
      <style>
        {`
          @media (max-width: 768px) {
            .responsive-sidebar .responsive-icon {
              display: block !important;
            }
          }
        `}
      </style>
      
      {/* Logo Area */}
      <div className="responsive-icon-center" style={{
        padding: 'var(--space-6)',
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-2)'
      }}>
        <span style={{ color: 'var(--accent-green)', fontWeight: 700, fontSize: '1.25rem', fontFamily: 'var(--font-mono)' }}>[SM]</span>
        <span className="responsive-hide" style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '1.25rem' }}>API</span>
      </div>

      <div style={{ padding: '0 var(--space-4)', flex: 1 }} className="responsive-p-sm">
        {/* Endpoints */}
        <div style={{ marginBottom: 'var(--space-6)' }}>
          <div className="responsive-hide" style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)', fontWeight: 600, letterSpacing: '1px', marginBottom: 'var(--space-3)', paddingLeft: 'var(--space-2)' }}>
            ENDPOINTS
          </div>
          {endpoints.map((ep) => <NavItem key={ep.path} item={ep} />)}
        </div>

        {/* Otros */}
        <div style={{ marginBottom: 'var(--space-6)' }}>
          <div className="responsive-hide" style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)', fontWeight: 600, letterSpacing: '1px', marginBottom: 'var(--space-3)', paddingLeft: 'var(--space-2)' }}>
            OTROS
          </div>
          {others.map((ep) => <NavItem key={ep.path} item={ep} />)}
        </div>

        {/* Redes */}
        <div style={{ marginBottom: 'var(--space-6)' }}>
          <div className="responsive-hide" style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)', fontWeight: 600, letterSpacing: '1px', marginBottom: 'var(--space-3)', paddingLeft: 'var(--space-2)' }}>
            REDES
          </div>
          <a href="https://github.com/Santy-M1502" target="_blank" rel="noreferrer" title="GitHub" className="responsive-icon-center" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 'var(--space-2) var(--space-3)', color: 'var(--text-secondary)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <Github size={18} /> <span className="responsive-hide">GitHub</span>
            </div>
            <ExternalLink className="responsive-hide" size={14} color="var(--text-tertiary)" />
          </a>
          <a href="https://www.linkedin.com/in/santiago-martinez-20a79b243/" target="_blank" rel="noreferrer" title="LinkedIn" className="responsive-icon-center" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 'var(--space-2) var(--space-3)', color: 'var(--text-secondary)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <Linkedin size={18} /> <span className="responsive-hide">LinkedIn</span>
            </div>
            <ExternalLink className="responsive-hide" size={14} color="var(--text-tertiary)" />
          </a>
          <a href="mailto:santy15021502@gmail.com" title="Email" className="responsive-icon-center" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 'var(--space-2) var(--space-3)', color: 'var(--text-secondary)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <Mail size={18} /> <span className="responsive-hide">Email</span>
            </div>
            <ExternalLink className="responsive-hide" size={14} color="var(--text-tertiary)" />
          </a>
        </div>
      </div>

      {/* Base URL & Tip */}
      <div className="responsive-hide" style={{ padding: 'var(--space-6) var(--space-4)', borderTop: '1px solid var(--border-color)' }}>
        <div style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)', fontWeight: 600, letterSpacing: '1px', marginBottom: 'var(--space-2)' }}>BASE URL</div>
        <div style={{ 
          backgroundColor: 'var(--bg-primary)', 
          padding: 'var(--space-2) var(--space-3)', 
          borderRadius: 'var(--radius-sm)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.75rem',
          color: 'var(--text-secondary)',
          border: '1px solid var(--border-color)',
          marginBottom: 'var(--space-4)'
        }}>
          https://portafoliosanty.vercel.app
        </div>
        
        <div style={{ display: 'flex', gap: 'var(--space-2)', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
          <Rocket size={16} color="var(--accent-green)" />
          <div>
            <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>TIP</span><br/>
            Navegá por los recursos usando la barra lateral.
          </div>
        </div>
      </div>
    </aside>
  );
};
