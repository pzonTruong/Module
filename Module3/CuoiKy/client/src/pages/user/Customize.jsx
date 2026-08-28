import { useState } from 'react';
import { Grid2X2, Columns2, LayoutGrid, Rows3, Check } from 'lucide-react';
import toast from 'react-hot-toast';

const themes = [
  { id: 'dark-indigo', name: 'Dark Indigo', primary: '#6366F1', bg: '#0F1117' },
  { id: 'dark-emerald', name: 'Dark Emerald', primary: '#10B981', bg: '#0A1210' },
  { id: 'dark-rose', name: 'Dark Rose', primary: '#F43F5E', bg: '#130B0E' },
  { id: 'dark-amber', name: 'Dark Amber', primary: '#F59E0B', bg: '#130F04' },
  { id: 'dark-sky', name: 'Dark Sky', primary: '#0EA5E9', bg: '#040D13' },
  { id: 'midnight', name: 'Midnight', primary: '#8B5CF6', bg: '#080812' },
];

const layouts = [
  { id: 'grid', icon: Grid2X2, label: '2-Column Grid' },
  { id: 'wide', icon: Columns2, label: 'Full Width' },
  { id: 'masonry', icon: LayoutGrid, label: 'Masonry' },
  { id: 'compact', icon: Rows3, label: 'Compact' },
];

export default function Customize() {
  const [selectedTheme, setSelectedTheme] = useState('dark-indigo');
  const [selectedLayout, setSelectedLayout] = useState('grid');
  const [options, setOptions] = useState({ animations: true, compactMode: false, showGrid: true, roundedCards: true, glassmorphism: true });

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Customize Interface</h1><p className="page-subtitle">Personalize your dashboard appearance</p></div>
        <button className="btn btn-primary" onClick={() => toast.success('Preferences saved!')}>Save Changes</button>
      </div>

      <div className="grid grid-2" style={{ gap: 20 }}>
        {/* Theme */}
        <div className="card">
          <div className="card-title" style={{ marginBottom: 16 }}>Color Theme</div>
          <div className="grid grid-3" style={{ gap: 10 }}>
            {themes.map(t => (
              <div key={t.id} onClick={() => setSelectedTheme(t.id)} style={{
                padding: '12px', borderRadius: 10, cursor: 'pointer', transition: 'var(--transition)',
                border: `2px solid ${selectedTheme === t.id ? t.primary : 'var(--border)'}`,
                background: t.bg,
              }}>
                <div style={{ width: 32, height: 6, background: t.primary, borderRadius: 3, marginBottom: 8 }}></div>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#fff' }}>{t.name}</div>
                {selectedTheme === t.id && (
                  <div style={{ color: t.primary, marginTop: 4, display: 'flex', alignItems: 'center' }}>
                    <Check size={14} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Layout */}
        <div className="card">
          <div className="card-title" style={{ marginBottom: 16 }}>Dashboard Layout</div>
          <div className="grid grid-2" style={{ gap: 10 }}>
            {layouts.map(l => {
              const Icon = l.icon;
              const isSelected = selectedLayout === l.id;
              return (
                <div key={l.id} onClick={() => setSelectedLayout(l.id)} style={{
                  padding: '16px', borderRadius: 10, cursor: 'pointer', textAlign: 'center', transition: 'var(--transition)',
                  border: `2px solid ${isSelected ? 'var(--accent-primary)' : 'var(--border)'}`,
                  background: isSelected ? 'var(--accent-purple-soft)' : 'var(--bg-input)',
                }}>
                  <div style={{ color: isSelected ? 'var(--accent-primary)' : 'var(--text-muted)', marginBottom: 8, display: 'flex', justifyContent: 'center' }}>
                    <Icon size={24} strokeWidth={1.8} />
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: isSelected ? 'var(--accent-primary)' : 'var(--text-secondary)' }}>{l.label}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Options */}
        <div className="card">
          <div className="card-title" style={{ marginBottom: 16 }}>Display Options</div>
          {Object.entries(options).map(([key, val]) => (
            <div key={key} className="flex items-center justify-between" style={{ padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 500, textTransform: 'capitalize' }}>{key.replace(/([A-Z])/g, ' $1')}</div>
              </div>
              <label className="toggle">
                <input type="checkbox" checked={val} onChange={e => setOptions(o => ({ ...o, [key]: e.target.checked }))} />
                <span className="toggle-slider"></span>
              </label>
            </div>
          ))}
        </div>

        {/* Preview */}
        <div className="card">
          <div className="card-title" style={{ marginBottom: 16 }}>Preview</div>
          <div style={{ background: themes.find(t => t.id === selectedTheme)?.bg || 'var(--bg-primary)', borderRadius: 12, padding: 16, border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
              {[0, 1, 2].map(i => (
                <div key={i} style={{ flex: 1, background: themes.find(t => t.id === selectedTheme)?.primary + '22', borderRadius: 8, padding: 10, borderLeft: `3px solid ${themes.find(t => t.id === selectedTheme)?.primary}` }}>
                  <div style={{ height: 8, background: '#ffffff22', borderRadius: 4, marginBottom: 6, width: '60%' }}></div>
                  <div style={{ height: 16, background: '#ffffff33', borderRadius: 4, width: '80%' }}></div>
                </div>
              ))}
            </div>
            <div style={{ background: '#ffffff08', borderRadius: 8, height: 80 }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}

