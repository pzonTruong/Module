import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  ArrowDownLeft,
  ArrowUpRight,
  ArrowRightLeft,
  ShieldCheck,
  DollarSign,
  PieChart as PieIcon,
  RefreshCw,
} from 'lucide-react';
import api from '../../services/api';
import './assets.css';

const AssetManagement = () => {
  const [wallet, setWallet] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadWallet = async () => {
    try {
      setLoading(true);
      const res = await api.get('/wallet');
      if (res.data.success) {
        setWallet(res.data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWallet();
  }, []);

  const isPnlPos = (wallet?.totalPnlUsd || 0) >= 0;

  return (
    <div className="assets-page">
      <div className="market-header">
        <div className="page-title-row">
          <div>
            <div className="auth-badge">
              <ShieldCheck size={14} />
              <span>Mã: TRD-ASST01</span>
            </div>
            <h1 className="page-title">
              <Wallet className="text-cyan" /> Quản Lý Tài Sản Cá Nhân
            </h1>
            <p className="page-subtitle">
              Tổng hợp số dư ví Spot, biến động danh mục, lãi/lỗ chưa thực hiện và phân bổ tài sản
            </p>
          </div>

          <button onClick={loadWallet} className="btn-secondary">
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            <span>Cập nhật số dư</span>
          </button>
        </div>
      </div>

      {/* Top Overview: Net Worth & Allocation Chart */}
      <div className="assets-top-grid">
        {/* Net Worth Card */}
        <div className="glass-card networth-card">
          <div>
            <div className="networth-label">Tổng Giá Trị Tài Sản Ròng (Net Worth)</div>
            <div className="networth-value">
              ${wallet?.netWorth?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              <span style={{ fontSize: '1rem', color: 'var(--text-muted)', marginLeft: 8 }}>USD</span>
            </div>

            <div className="pnl-row">
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Lãi / Lỗ Tạm Tính (PnL): </span>
                <span className={isPnlPos ? 'badge-up' : 'badge-down'}>
                  {isPnlPos ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {isPnlPos ? '+' : ''}${wallet?.totalPnlUsd?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} (
                  {isPnlPos ? '+' : ''}{wallet?.totalPnlPercent?.toFixed(2)}%)
                </span>
              </div>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Số dư USDT khả dụng: </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--accent-cyan)' }}>
                  ${wallet?.usdtBalance?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="assets-quick-actions">
            <Link to="/trading" className="btn-primary">
              <ArrowRightLeft size={16} />
              <span>Giao Dịch Ngay</span>
            </Link>
            <Link to="/payment?action=deposit" className="btn-secondary">
              <ArrowDownLeft size={16} />
              <span>Nạp Tiền (Deposit)</span>
            </Link>
            <Link to="/payment?action=withdraw" className="btn-secondary">
              <ArrowUpRight size={16} />
              <span>Rút Tiền (Withdraw)</span>
            </Link>
          </div>
        </div>

        {/* Allocation Pie Chart */}
        <div className="glass-card allocation-card">
          <div style={{ fontSize: '0.95rem', fontWeight: 700, alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
            <PieIcon size={18} className="text-cyan" /> Phân Bổ Danh Mục
          </div>

          <div style={{ width: '100%', height: 180 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={wallet?.allocation || []}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={3}
                >
                  {(wallet?.allocation || []).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val) => [`$${Number(val).toLocaleString()}`, 'Giá trị']}
                  contentStyle={{ background: '#0e131f', borderColor: 'rgba(255,255,255,0.1)', borderRadius: 8 }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Allocation Legend */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center', marginTop: '10px' }}>
            {(wallet?.allocation || []).map((item) => (
              <span
                key={item.symbol}
                style={{ fontSize: '0.75rem', display: 'inline-flex', alignItems: 'center', gap: '4px', background: 'rgba(255,255,255,0.04)', padding: '2px 8px', borderRadius: 4 }}
              >
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: item.color }}></span>
                <span>{item.symbol}: {item.percent}%</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Asset Holdings Table */}
      <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '16px' }}>
        Danh Sách Tài Sản Nắm Giữ (Spot Portfolio)
      </h3>

      <div className="glass-card crypto-table-container">
        <table className="crypto-table">
          <thead>
            <tr>
              <th>Tài Sản</th>
              <th>Số Lượng Sở Hữu</th>
              <th>Giá Mua Trung Bình</th>
              <th>Giá Thị Trường Hiện Tại</th>
              <th>Tổng Giá Trị Quy Đổi</th>
              <th>Lãi / Lỗ Chưa Thực Hiện (PnL)</th>
              <th style={{ textAlign: 'center' }}>Thao Tác Nhanh</th>
            </tr>
          </thead>
          <tbody>
            {/* USDT Row */}
            <tr>
              <td>
                <div className="coin-cell">
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      background: 'rgba(0, 242, 254, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent-cyan)',
                      fontWeight: 800,
                    }}
                  >
                    $
                  </div>
                  <div className="coin-info">
                    <span className="coin-name">Tether USD</span>
                    <span className="coin-symbol">USDT</span>
                  </div>
                </div>
              </td>
              <td className="price-cell">
                {wallet?.usdtBalance?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </td>
              <td className="num-cell">$1.00</td>
              <td className="num-cell">$1.00</td>
              <td className="price-cell">
                ${wallet?.usdtBalance?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </td>
              <td className="num-cell">-- (Ổn định)</td>
              <td style={{ textAlign: 'center' }}>
                <Link to="/payment?action=deposit" className="btn-table-action">
                  Nạp / Rút
                </Link>
              </td>
            </tr>

            {/* Crypto Assets */}
            {wallet?.assets?.map((asset) => {
              const isAssetPos = asset.pnlUsd >= 0;
              return (
                <tr key={asset.symbol}>
                  <td>
                    <div className="coin-cell">
                      {asset.icon ? (
                        <img src={asset.icon} alt={asset.name} className="coin-icon" />
                      ) : (
                        <div className="coin-icon" style={{ background: '#1e293b' }} />
                      )}
                      <div className="coin-info">
                        <span className="coin-name">{asset.name}</span>
                        <span className="coin-symbol">{asset.symbol}</span>
                      </div>
                    </div>
                  </td>
                  <td className="price-cell">{asset.amount}</td>
                  <td className="num-cell">${asset.averageBuyPrice?.toLocaleString()}</td>
                  <td className="num-cell">${asset.currentPrice?.toLocaleString()}</td>
                  <td className="price-cell" style={{ color: '#fff' }}>
                    ${asset.totalValue?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td>
                    <span className={isAssetPos ? 'badge-up' : 'badge-down'}>
                      {isAssetPos ? '+' : ''}${asset.pnlUsd?.toFixed(2)} ({isAssetPos ? '+' : ''}
                      {asset.pnlPercent?.toFixed(2)}%)
                    </span>
                  </td>
                  <td>
                    <div className="table-actions" style={{ justifyContent: 'center' }}>
                      <Link to={`/trading?symbol=${asset.symbol}`} className="btn-table-action">
                        Giao Dịch
                      </Link>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AssetManagement;
