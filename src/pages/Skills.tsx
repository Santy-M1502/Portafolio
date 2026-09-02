import React, { useState } from 'react';
import { ResponsePanel } from '../components/layout/ResponsePanel';
import { JSONViewer } from '../components/ui/JSONViewer';
import skillsData from '../data/skills.json';

type Category = 'all' | 'frontend' | 'backend' | 'tools' | 'other';

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('all');

  const categories: { key: Category; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'frontend', label: 'Frontend' },
    { key: 'backend', label: 'Backend' },
    { key: 'tools', label: 'Tools' },
    { key: 'other', label: 'Other' },
  ];

  const filtered = activeCategory === 'all' 
    ? skillsData 
    : skillsData.filter(s => s.category === activeCategory);

  const getBarColor = (percent: number) => {
    if (percent >= 85) return 'var(--accent-green)';
    if (percent >= 70) return 'var(--accent-blue)';
    return 'var(--accent-orange)';
  };

  return (
    <ResponsePanel method="GET" status={200} time="28ms" size="2.8kb" showHeader={true}>
      <div className="responsive-flex" style={{ display: 'flex', gap: 'var(--space-6)', height: '100%', alignItems: 'flex-start' }}>
        
        {/* Left Column: JSON */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', minWidth: 0, width: '100%' }}>
          <div style={{ display: 'flex', gap: 'var(--space-4)', borderBottom: '1px solid var(--border-color)', paddingBottom: 'var(--space-2)' }}>
            <span style={{ color: 'var(--accent-green)', fontWeight: 600, borderBottom: '2px solid var(--accent-green)', paddingBottom: 'var(--space-2)' }}>RESPONSE</span>
          </div>
          <div>
            <JSONViewer data={filtered} />
          </div>
        </div>

        {/* Right Column: Visual Skills */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', overflowY: 'auto', minWidth: 0, width: '100%' }}>
          
          {/* Category Filter Tabs */}
          <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
            {categories.map(cat => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                style={{
                  padding: '6px 14px',
                  borderRadius: '16px',
                  fontSize: '0.8rem',
                  fontWeight: 500,
                  backgroundColor: activeCategory === cat.key ? 'var(--accent-green-faded)' : 'var(--bg-tertiary)',
                  color: activeCategory === cat.key ? 'var(--accent-green)' : 'var(--text-secondary)',
                  border: activeCategory === cat.key ? '1px solid var(--accent-green)' : '1px solid var(--border-color)',
                  transition: 'all 0.2s ease'
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Skills Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 'var(--space-3)' }}>
            {filtered.map((skill, i) => (
              <div key={i} style={{ 
                backgroundColor: 'var(--bg-secondary)', 
                padding: 'var(--space-4)', 
                borderRadius: 'var(--radius-md)', 
                border: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-3)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                  <img 
                    src={skill.icon} 
                    alt={skill.name} 
                    style={{ width: '24px', height: '24px' }}
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  />
                  <span style={{ color: 'var(--text-primary)', fontSize: '0.9rem', fontWeight: 500, flex: 1 }}>{skill.name}</span>
                  <span style={{ color: getBarColor(skill.percent), fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>{skill.percent}%</span>
                </div>
                <div style={{ width: '100%', height: '4px', backgroundColor: 'var(--bg-primary)', borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{ 
                    width: `${skill.percent}%`, 
                    height: '100%', 
                    backgroundColor: getBarColor(skill.percent),
                    borderRadius: '2px',
                    transition: 'width 0.8s ease-out'
                  }}></div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Stats */}
          <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
            {categories.filter(c => c.key !== 'all').map(cat => {
              const catSkills = skillsData.filter(s => s.category === cat.key);
              const avg = Math.round(catSkills.reduce((sum, s) => sum + s.percent, 0) / catSkills.length);
              return (
                <div key={cat.key} style={{ 
                  backgroundColor: 'var(--bg-secondary)', 
                  padding: 'var(--space-3) var(--space-4)', 
                  borderRadius: 'var(--radius-md)', 
                  border: '1px solid var(--border-color)',
                  flex: 1,
                  minWidth: '120px',
                  textAlign: 'center'
                }}>
                  <div style={{ color: 'var(--text-tertiary)', fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '4px' }}>{cat.label}</div>
                  <div style={{ color: 'var(--text-primary)', fontSize: '1.25rem', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>{avg}%</div>
                  <div style={{ color: 'var(--text-tertiary)', fontSize: '0.7rem' }}>{catSkills.length} skills</div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </ResponsePanel>
  );
};
