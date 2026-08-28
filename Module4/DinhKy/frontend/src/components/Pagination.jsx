import React from 'react';

function Pagination({ page, totalPages, total, limit, onPageChange, onLimitChange }) {
  return (
    <div className="pagination-container">
      <div className="pagination-info">
        Hiển thị <strong>{total === 0 ? 0 : (page - 1) * limit + 1}</strong> -{' '}
        <strong>{Math.min(page * limit, total)}</strong> trong tổng số <strong>{total}</strong> bản ghi
      </div>

      <div className="pagination-controls">
        <div className="limit-selector">
          <label htmlFor="limit-select">Số hàng / trang:</label>
          <select
            id="limit-select"
            value={limit}
            onChange={(e) => onLimitChange(Number(e.target.value))}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>

        <div className="page-buttons">
          <button
            type="button"
            className="page-btn"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
          >
            &laquo; Trước
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              type="button"
              className={`page-btn ${p === page ? 'active' : ''}`}
              onClick={() => onPageChange(p)}
            >
              {p}
            </button>
          ))}

          <button
            type="button"
            className="page-btn"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
          >
            Sau &raquo;
          </button>
        </div>
      </div>
    </div>
  );
}

export default Pagination;
