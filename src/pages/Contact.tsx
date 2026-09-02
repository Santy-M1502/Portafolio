import React, { useState } from 'react';
import { ResponsePanel } from '../components/layout/ResponsePanel';
import { JSONViewer } from '../components/ui/JSONViewer';
import { Send, CheckCircle2 } from 'lucide-react';

export const Contact: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [response, setResponse] = useState<any>({
    message: "Ready to accept POST requests to /contact",
    schema: {
      name: "string (required)",
      email: "string (email, required)",
      message: "string (required)"
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    setTimeout(() => {
      setStatus('success');
      setResponse({
        status: 201,
        message: "Resource created successfully",
        data: {
          id: `msg_${Math.random().toString(36).substr(2, 9)}`,
          timestamp: new Date().toISOString(),
          ...formData
        }
      });
    }, 1500);
  };

  return (
    <ResponsePanel method="POST" status={status === 'success' ? 201 : 200} time={status === 'success' ? "1540ms" : "24ms"} showHeader={true}>
      <div className="responsive-flex" style={{ display: 'flex', gap: 'var(--space-6)', height: '100%', alignItems: 'flex-start' }}>
        
        {/* Left Column: Form Action */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', minWidth: 0, width: '100%' }}>
          <div style={{ display: 'flex', gap: 'var(--space-4)', borderBottom: '1px solid var(--border-color)', paddingBottom: 'var(--space-2)' }}>
            <span style={{ color: 'var(--accent-orange)', fontWeight: 600, borderBottom: '2px solid var(--accent-orange)', paddingBottom: 'var(--space-2)' }}>REQUEST BODY</span>
          </div>

          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: 'var(--space-6)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
            {status === 'idle' && (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: 'var(--space-2)', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', fontSize: '0.875rem' }}>
                    "name":
                  </label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    style={{
                      width: '100%', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-color)',
                      color: 'var(--text-primary)', padding: 'var(--space-3)', borderRadius: 'var(--radius-sm)',
                      fontFamily: 'var(--font-mono)', outline: 'none'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: 'var(--space-2)', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', fontSize: '0.875rem' }}>
                    "email":
                  </label>
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    style={{
                      width: '100%', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-color)',
                      color: 'var(--text-primary)', padding: 'var(--space-3)', borderRadius: 'var(--radius-sm)',
                      fontFamily: 'var(--font-mono)', outline: 'none'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: 'var(--space-2)', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', fontSize: '0.875rem' }}>
                    "message":
                  </label>
                  <textarea 
                    required
                    rows={4}
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                    style={{
                      width: '100%', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-color)',
                      color: 'var(--text-primary)', padding: 'var(--space-3)', borderRadius: 'var(--radius-sm)',
                      fontFamily: 'var(--font-mono)', outline: 'none', resize: 'vertical'
                    }}
                  />
                </div>
                <button 
                  type="submit"
                  style={{
                    backgroundColor: 'var(--accent-orange)', color: '#fff', padding: 'var(--space-3)',
                    borderRadius: 'var(--radius-sm)', fontWeight: 600, marginTop: 'var(--space-2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2)'
                  }}
                >
                  <Send size={16} /> SEND POST REQUEST
                </button>
              </form>
            )}

            {status === 'loading' && (
              <div style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)', height: '300px', justifyContent: 'center' }}>
                <span style={{ display: 'inline-block', animation: 'blink 1s step-end infinite', width: '2px', height: '16px', backgroundColor: 'var(--accent-orange)' }} />
                Establishing secure connection...
              </div>
            )}

            {status === 'success' && (
              <div style={{ height: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-4)' }}>
                <CheckCircle2 size={48} color="var(--accent-green)" />
                <h3 style={{ color: 'var(--text-primary)', fontSize: '1.25rem' }}>Message received</h3>
                <button 
                  onClick={() => { setStatus('idle'); setFormData({ name: '', email: '', message: '' }); setResponse({message: "Ready to accept POST requests"}); }}
                  style={{ color: 'var(--text-secondary)', textDecoration: 'underline' }}
                >
                  Create another
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Server Response JSON */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', overflowY: 'auto', paddingRight: 'var(--space-2)' }}>
          <div style={{ display: 'flex', gap: 'var(--space-4)', borderBottom: '1px solid var(--border-color)', paddingBottom: 'var(--space-2)' }}>
            <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>SERVER RESPONSE</span>
          </div>
          <div style={{ flex: 1 }}>
            <JSONViewer data={response} />
          </div>
        </div>

      </div>
    </ResponsePanel>
  );
};
