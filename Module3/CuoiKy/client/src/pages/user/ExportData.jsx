import { useState } from 'react';
import { FileText, BarChart2, Sheet, Code, Download } from 'lucide-react';
import toast from 'react-hot-toast';

const formats = [
  { id: 'pdf', icon: FileText, label: 'PDF', desc: 'Formatted report document' },
  { id: 'csv', icon: BarChart2, label: 'CSV', desc: 'Comma-separated values' },
  { id: 'excel', icon: Sheet, label: 'Excel', desc: 'Microsoft Excel spreadsheet' },
  { id: 'json', icon: Code, label: 'JSON', desc: 'Machine-readable format' },
];

export default function ExportData() {
  const [selectedFormat, setSelectedFormat] = useState('pdf');
  const [options, setOptions] = useState({ includeCharts: true, includeRawData: true, dateRange: '30', dashboards: 'all' });
  const [loading, setLoading] = useState(false);

  const handleExport = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success(`Exported as ${selectedFormat.toUpperCase()} successfully!`);
    }, 1800);
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div><h1 className="page-title">Export Data</h1><p className="page-subtitle">Export dashboard data in various formats</p></div>
      </div>

      <div className="grid grid-2" style={{ gap: 20 }}>
        <div>
          {/* Format selector */}
          <div className="card" style={{ marginBottom: 20 }}>
            <div className="card-title" style={{ marginBottom: 16 }}>Export Format</div>
            <div className="grid grid-2" style={{ gap: 10 }}>
              {formats.map(f => {
                const Icon = f.icon;
                const isSelected = selectedFormat === f.id;
                return (
                  <div key={f.id} onClick={() => setSelectedFormat(f.id)} style={{
                    padding: '16px', borderRadius: 10, cursor: 'pointer', transition: 'var(--transition)', textAlign: 'center',
                    border: `2px solid ${isSelected ? 'var(--accent-primary)' : 'var(--border)'}`,
                    background: isSelected ? 'var(--accent-purple-soft)' : 'var(--bg-input)',
                  }}>
                    <div style={{ color: isSelected ? 'var(--accent-primary)' : 'var(--text-muted)', marginBottom: 8, display: 'flex', justifyContent: 'center' }}>
                      <Icon size={28} strokeWidth={1.8} />
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{f.label}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{f.desc}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Options */}
          <div className="card">
            <div className="card-title" style={{ marginBottom: 16 }}>Export Options</div>
            <div className="form-group"><label className="form-label">Date Range</label>
              <select className="form-select" value={options.dateRange} onChange={e => setOptions({ ...options, dateRange: e.target.value })}>
                <option value="7">Last 7 days</option>
                <option value="30">Last 30 days</option>
                <option value="90">Last 90 days</option>
                <option value="365">Last year</option>
                <option value="all">All time</option>
              </select></div>
            <div className="form-group"><label className="form-label">Dashboards</label>
              <select className="form-select" value={options.dashboards} onChange={e => setOptions({ ...options, dashboards: e.target.value })}>
                <option value="all">All dashboards</option>
                <option value="selected">Selected dashboards</option>
              </select></div>
            {[{ key: 'includeCharts', label: 'Include Charts' }, { key: 'includeRawData', label: 'Include Raw Data' }].map(o => (
              <div key={o.key} className="flex items-center justify-between" style={{ padding: '10px 0' }}>
                <span style={{ fontSize: 14 }}>{o.label}</span>
                <label className="toggle"><input type="checkbox" checked={options[o.key]} onChange={e => setOptions({ ...options, [o.key]: e.target.checked })} /><span className="toggle-slider"></span></label>
              </div>
            ))}
          </div>
        </div>

        {/* Summary + Export button */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="card-title" style={{ marginBottom: 16 }}>Export Summary</div>
          <div style={{ flex: 1, background: 'var(--bg-input)', borderRadius: 10, padding: 20, marginBottom: 20 }}>
            {[
              { label: 'Format', value: selectedFormat.toUpperCase() },
              { label: 'Date Range', value: `Last ${options.dateRange === 'all' ? 'All' : options.dateRange + ' days'}` },
              { label: 'Dashboards', value: options.dashboards === 'all' ? 'All (3)' : 'Selected' },
              { label: 'Charts Included', value: options.includeCharts ? 'Yes' : 'No' },
              { label: 'Raw Data', value: options.includeRawData ? 'Yes' : 'No' },
              { label: 'Est. File Size', value: selectedFormat === 'pdf' ? '~2.4 MB' : '~180 KB' },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between" style={{ padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                <span style={{ color: 'var(--text-secondary)', fontSize: 14 }}>{label}</span>
                <span style={{ fontWeight: 600, fontSize: 14 }}>{value}</span>
              </div>
            ))}
          </div>
          <button className="btn btn-primary btn-lg w-full" onClick={handleExport} disabled={loading} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            {loading ? <><span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }}></span> Exporting...</> : <><Download size={18} /> Export as {selectedFormat.toUpperCase()}</>}
          </button>
        </div>
      </div>
    </div>
  );
}

