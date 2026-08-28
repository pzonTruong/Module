import React from 'react';

export default function FilterSidebar({ filters, setFilters }) {
  const typeOptions = ['Sport', 'SUV', 'MPV', 'Sedan', 'Coupe', 'Hatchback'];
  const capacityOptions = ['2 People', '4 People', '6 People', '8 People'];

  const handleTypeChange = (type) => {
    setFilters(prev => {
      const currentTypes = prev.types || [];
      const updated = currentTypes.includes(type)
        ? currentTypes.filter(t => t !== type)
        : [...currentTypes, type];
      return { ...prev, types: updated };
    });
  };

  const handleCapacityChange = (cap) => {
    setFilters(prev => {
      const currentCaps = prev.capacities || [];
      const updated = currentCaps.includes(cap)
        ? currentCaps.filter(c => c !== cap)
        : [...currentCaps, cap];
      return { ...prev, capacities: updated };
    });
  };

  return (
    <aside className="filter-sidebar">
      <div>
        <h4 className="filter-group-title">LOẠI XE (TYPE)</h4>
        {typeOptions.map(type => (
          <label key={type} className="filter-item">
            <input
              type="checkbox"
              checked={(filters.types || []).includes(type)}
              onChange={() => handleTypeChange(type)}
            />
            <span>{type}</span>
          </label>
        ))}
      </div>

      <div>
        <h4 className="filter-group-title">SỨC CHỨA (CAPACITY)</h4>
        {capacityOptions.map(cap => (
          <label key={cap} className="filter-item">
            <input
              type="checkbox"
              checked={(filters.capacities || []).includes(cap)}
              onChange={() => handleCapacityChange(cap)}
            />
            <span>{cap}</span>
          </label>
        ))}
      </div>

      <div>
        <h4 className="filter-group-title">GIÁ THUÊ TỐI ĐA ($/NGÀY)</h4>
        <input
          type="range"
          min="50"
          max="200"
          step="5"
          value={filters.maxPrice || 200}
          onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
          style={{ width: '100%', accentColor: 'var(--primary-color)' }}
        />
        <div style={{ fontSize: '14px', fontWeight: '700', textAlign: 'right', marginTop: '4px' }}>
          Max: ${filters.maxPrice || 200}.00
        </div>
      </div>
    </aside>
  );
}
