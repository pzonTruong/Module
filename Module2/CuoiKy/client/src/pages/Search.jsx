import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { SlidersHorizontal, Search, ArrowUpDown, X } from 'lucide-react';
import FilterSidebar from '../components/FilterSidebar';
import CarCard from '../components/CarCard';
import { apiFetch } from '../services/api';

export default function VehicleSearch() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialSearch = searchParams.get('search') || '';

  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilter, setShowFilter] = useState(true);
  const [sortBy, setSortBy] = useState('default');
  const [searchInput, setSearchInput] = useState(initialSearch);

  const [filters, setFilters] = useState({
    types: [],
    capacities: [],
    maxPrice: 200,
    search: initialSearch
  });

  useEffect(() => {
    fetchVehicles();
  }, [filters, sortBy]);

  const fetchVehicles = async () => {
    try {
      setLoading(true);
      const q = new URLSearchParams();
      if (filters.search) q.append('search', filters.search);
      if (filters.types.length > 0) q.append('type', filters.types.join(','));
      if (filters.capacities.length > 0) q.append('capacity', filters.capacities.join(','));
      if (filters.maxPrice < 200) q.append('maxPrice', filters.maxPrice);

      let data = await apiFetch(`/vehicles?${q.toString()}`);

      // Sort
      if (sortBy === 'price_asc') data = [...data].sort((a, b) => a.pricePerDay - b.pricePerDay);
      else if (sortBy === 'price_desc') data = [...data].sort((a, b) => b.pricePerDay - a.pricePerDay);
      else if (sortBy === 'rating') data = [...data].sort((a, b) => (b.rating || 0) - (a.rating || 0));

      setVehicles(data);
    } catch (err) {
      console.error('Error searching vehicles:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setFilters(prev => ({ ...prev, search: searchInput }));
  };

  const clearFilters = () => {
    setFilters({ types: [], capacities: [], maxPrice: 200, search: '' });
    setSearchInput('');
    setSortBy('default');
  };

  const activeFilterCount = filters.types.length + filters.capacities.length + (filters.maxPrice < 200 ? 1 : 0) + (filters.search ? 1 : 0);

  return (
    <div>
      {/* Search Bar */}
      <div style={{ background: 'var(--card-bg)', padding: '20px 24px', borderRadius: '10px', marginBottom: '24px', boxShadow: 'var(--shadow-sm)', display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
        <form onSubmit={handleSearch} style={{ flex: 1, display: 'flex', gap: '10px', minWidth: '260px' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input
              type="text"
              placeholder="Tên xe, dòng xe hoặc địa điểm..."
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              style={{ width: '100%', padding: '10px 12px 10px 38px', borderRadius: '8px', border: '1px solid var(--border-solid)', fontSize: '14px', outline: 'none' }}
            />
          </div>
          <button type="submit" className="btn-primary" style={{ padding: '10px 20px' }}>
            Tìm Kiếm
          </button>
        </form>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-solid)', fontSize: '13px', outline: 'none', background: '#F6F7F9' }}>
            <option value="default">Sắp xếp mặc định</option>
            <option value="price_asc">Giá tăng dần</option>
            <option value="price_desc">Giá giảm dần</option>
            <option value="rating">Đánh giá cao nhất</option>
          </select>

          <button className="btn-outline" style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '6px', position: 'relative' }} onClick={() => setShowFilter(!showFilter)}>
            <SlidersHorizontal size={16} /> Bộ lọc
            {activeFilterCount > 0 && (
              <span style={{ position: 'absolute', top: '-6px', right: '-6px', background: 'var(--primary-color)', color: '#fff', width: '18px', height: '18px', borderRadius: '50%', fontSize: '11px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700' }}>
                {activeFilterCount}
              </span>
            )}
          </button>

          {activeFilterCount > 0 && (
            <button className="btn-outline" style={{ padding: '10px 16px', color: 'var(--danger-color)', borderColor: 'var(--danger-color)', display: 'flex', alignItems: 'center', gap: '6px' }} onClick={clearFilters}>
              <X size={16} /> Xóa bộ lọc
            </button>
          )}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: showFilter ? '260px 1fr' : '1fr', gap: '24px', alignItems: 'start' }}>
        {showFilter && (
          <FilterSidebar filters={filters} setFilters={setFilters} />
        )}

        <main>
          {/* Results Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h2 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-dark)' }}>
              {loading ? 'Đang tìm kiếm...' : `Tìm thấy ${vehicles.length} xe phù hợp`}
            </h2>
            {filters.search && (
              <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                Kết quả cho: <strong>"{filters.search}"</strong>
              </span>
            )}
          </div>

          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px,1fr))', gap: '20px' }}>
              {[1,2,3,4,5,6].map(i => (
                <div key={i} style={{ background: 'var(--card-bg)', borderRadius: '10px', height: '320px', animation: 'pulse 1.5s infinite' }} />
              ))}
            </div>
          ) : vehicles.length === 0 ? (
            <div style={{ background: 'var(--card-bg)', padding: '60px', borderRadius: '10px', textAlign: 'center' }}>
              <Search size={48} style={{ color: 'var(--text-secondary)', margin: '0 auto 16px' }} />
              <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>Không tìm thấy xe phù hợp</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Hãy thử điều chỉnh bộ lọc hoặc từ khóa tìm kiếm.</p>
              <button className="btn-primary" style={{ marginTop: '16px' }} onClick={clearFilters}>
                Xóa bộ lọc & Xem tất cả xe
              </button>
            </div>
          ) : (
            <div className="cars-grid">
              {vehicles.map(car => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
