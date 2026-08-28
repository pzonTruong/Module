import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CreditCard,
  ArrowDownLeft,
  ArrowUpRight,
  Building2,
  QrCode,
  ShieldCheck,
  CheckCircle,
  Clock,
  Wallet,
} from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import './payment.css';

const PaymentManagement = () => {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('action') === 'withdraw' ? 'WITHDRAW' : 'DEPOSIT';

  const [activeTab, setActiveTab] = useState(initialTab); // 'DEPOSIT' | 'WITHDRAW'
  const [method, setMethod] = useState('BANK_TRANSFER');
  const [amount, setAmount] = useState('');
  const [bankName, setBankName] = useState('Vietcombank');
  const [accountNumber, setAccountNumber] = useState('190384729102');
  const [accountHolder, setAccountHolder] = useState('TRAN THI TRADER');
  const [cryptoAddress, setCryptoAddress] = useState('TXnP9r2Kq4...8sM12 (TRC20)');
  const [network, setNetwork] = useState('TRC20');
  const [transactions, setTransactions] = useState([]);
  const [wallet, setWallet] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const loadData = async () => {
    try {
      const [txRes, walletRes] = await Promise.all([
        api.get('/payment/transactions'),
        api.get('/wallet'),
      ]);
      if (txRes.data.success) {
        setTransactions(txRes.data.data);
      }
      if (walletRes.data.success) {
        setWallet(walletRes.data.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDeposit = async (e) => {
    e.preventDefault();
    if (!amount || Number(amount) < 10) {
      toast.error('Số tiền nạp tối thiểu là 10 USDT');
      return;
    }

    try {
      setSubmitting(true);
      const res = await api.post('/payment/deposit', {
        amount: Number(amount),
        method,
        bankName,
        accountNumber,
        cryptoAddress,
        network,
      });

      if (res.data.success) {
        toast.success(res.data.message);
        setAmount('');
        loadData();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Nạp tiền thất bại');
    } finally {
      setSubmitting(false);
    }
  };

  const handleWithdraw = async (e) => {
    e.preventDefault();
    if (!amount || Number(amount) < 20) {
      toast.error('Số tiền rút tối thiểu là 20 USDT');
      return;
    }

    try {
      setSubmitting(true);
      const res = await api.post('/payment/withdraw', {
        amount: Number(amount),
        method,
        bankName,
        accountNumber,
        accountHolder,
        cryptoAddress,
        network,
      });

      if (res.data.success) {
        toast.success(res.data.message);
        setAmount('');
        loadData();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Rút tiền thất bại');
    } finally {
      setSubmitting(false);
    }
  };

  const fee = activeTab === 'DEPOSIT' ? (method === 'VISA_MASTERCARD' ? Number(amount || 0) * 0.015 : 0) : 0.5;
  const net = Math.max(0, Number(amount || 0) - fee);

  return (
    <div className="payment-page">
      <div className="market-header">
        <div className="auth-badge">
          <ShieldCheck size={14} />
          <span>Mã: TRD-FIN01</span>
        </div>
        <h1 className="page-title">
          <CreditCard className="text-cyan" /> Quản Lý Thanh Toán & Nạp/Rút Tiền
        </h1>
        <p className="page-subtitle">
          Thực hiện nạp tiền và rút tiền qua Ngân hàng, Thẻ quốc tế Visa/Mastercard hoặc cổng Crypto bảo mật
        </p>
      </div>

      <div className="payment-layout">
        {/* Left: Action Form */}
        <div className="glass-card payment-form-card">
          {/* Top Switcher (Deposit / Withdraw) */}
          <div className="order-type-tabs" style={{ gridTemplateColumns: '1fr 1fr', marginBottom: 18 }}>
            <button
              className={`order-tab-btn buy ${activeTab === 'DEPOSIT' ? 'active' : ''}`}
              onClick={() => setActiveTab('DEPOSIT')}
            >
              <ArrowDownLeft size={16} style={{ display: 'inline', marginRight: 4 }} />
              Nạp Tiền (Deposit)
            </button>
            <button
              className={`order-tab-btn sell ${activeTab === 'WITHDRAW' ? 'active' : ''}`}
              onClick={() => setActiveTab('WITHDRAW')}
            >
              <ArrowUpRight size={16} style={{ display: 'inline', marginRight: 4 }} />
              Rút Tiền (Withdraw)
            </button>
          </div>

          <div className="trade-wallet-bar" style={{ marginBottom: 16 }}>
            <span>Số dư USDT khả dụng:</span>
            <span className="wallet-balance-val">
              ${wallet?.usdtBalance?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USDT
            </span>
          </div>

          {/* Payment Methods */}
          <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8, display: 'block' }}>
            Phương thức thanh toán:
          </label>
          <div className="payment-methods-grid">
            <button
              type="button"
              className={`method-btn ${method === 'BANK_TRANSFER' ? 'active' : ''}`}
              onClick={() => setMethod('BANK_TRANSFER')}
            >
              <Building2 size={20} />
              <span>Chuyển Khoản NH</span>
            </button>
            <button
              type="button"
              className={`method-btn ${method === 'VISA_MASTERCARD' ? 'active' : ''}`}
              onClick={() => setMethod('VISA_MASTERCARD')}
            >
              <CreditCard size={20} />
              <span>Thẻ Visa / Master</span>
            </button>
            <button
              type="button"
              className={`method-btn ${method === 'CRYPTO_TRANSFER' ? 'active' : ''}`}
              onClick={() => setMethod('CRYPTO_TRANSFER')}
            >
              <QrCode size={20} />
              <span>Ví Crypto (TRC20)</span>
            </button>
          </div>

          <form onSubmit={activeTab === 'DEPOSIT' ? handleDeposit : handleWithdraw} className="auth-form">
            <div className="form-group">
              <label>Số tiền {activeTab === 'DEPOSIT' ? 'muốn nạp' : 'muốn rút'} ($ USDT)</label>
              <input
                type="number"
                step="any"
                placeholder={activeTab === 'DEPOSIT' ? 'Tối thiểu 10 USDT' : 'Tối thiểu 20 USDT'}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>

            {method === 'BANK_TRANSFER' && (
              <>
                <div className="form-group">
                  <label>Ngân hàng nhận / thụ hưởng</label>
                  <select value={bankName} onChange={(e) => setBankName(e.target.value)}>
                    <option value="Vietcombank">Vietcombank (Ngoại Thương)</option>
                    <option value="Techcombank">Techcombank (Kỹ Thương)</option>
                    <option value="MBBank">MBBank (Quân Đội)</option>
                    <option value="ACB">ACB (Á Châu)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Số tài khoản ngân hàng</label>
                  <input
                    type="text"
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    required
                  />
                </div>
              </>
            )}

            {method === 'CRYPTO_TRANSFER' && (
              <>
                <div className="form-group">
                  <label>Mạng lưới Blockchain</label>
                  <select value={network} onChange={(e) => setNetwork(e.target.value)}>
                    <option value="TRC20">Tron (TRC20) - Phí thấp, cực nhanh</option>
                    <option value="ERC20">Ethereum (ERC20)</option>
                    <option value="BEP20">BNB Chain (BEP20)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Địa chỉ ví USDT của bạn</label>
                  <input
                    type="text"
                    value={cryptoAddress}
                    onChange={(e) => setCryptoAddress(e.target.value)}
                    required
                  />
                </div>
              </>
            )}

            {/* Payment Summary */}
            <div className="payment-summary-box">
              <div className="trade-summary-row">
                <span>Số tiền gốc:</span>
                <span>${Number(amount || 0).toLocaleString()} USDT</span>
              </div>
              <div className="trade-summary-row">
                <span>Phí dịch vụ:</span>
                <span>${fee.toFixed(2)} USDT</span>
              </div>
              <div className="trade-summary-row" style={{ fontWeight: 700, color: '#fff' }}>
                <span>Thực nhận vào ví:</span>
                <span style={{ color: activeTab === 'DEPOSIT' ? 'var(--accent-green)' : 'var(--accent-cyan)' }}>
                  ${net.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USDT
                </span>
              </div>
            </div>

            <button
              type="submit"
              className={`btn-trade-submit ${activeTab === 'DEPOSIT' ? 'btn-trade-buy' : 'btn-trade-sell'}`}
              disabled={submitting}
              style={{ marginTop: 10 }}
            >
              {submitting
                ? 'Đang xử lý giao dịch...'
                : activeTab === 'DEPOSIT'
                ? `Xác Nhận Nạp $${Number(amount || 0).toLocaleString()} USDT`
                : `Xác Nhận Rút $${Number(amount || 0).toLocaleString()} USDT`}
            </button>
          </form>
        </div>

        {/* Right: Transactions History */}
        <div className="glass-card" style={{ padding: 24 }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 16 }}>
            Lịch Sử Giao Dịch Thanh Toán ({transactions.length})
          </h3>

          <div style={{ overflowX: 'auto' }}>
            <table className="crypto-table">
              <thead>
                <tr>
                  <th>Mã GD</th>
                  <th>Loại</th>
                  <th>Phương Thức</th>
                  <th>Số Tiền</th>
                  <th>Thực Nhận</th>
                  <th>Thời Gian</th>
                  <th>Trạng Thái</th>
                </tr>
              </thead>
              <tbody>
                {transactions.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ textAlign: 'center', padding: 30, color: 'var(--text-muted)' }}>
                      Chưa có lịch sử giao dịch thanh toán nào.
                    </td>
                  </tr>
                ) : (
                  transactions.map((tx) => (
                    <tr key={tx._id}>
                      <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--accent-cyan)' }}>
                        {tx.txCode}
                      </td>
                      <td>
                        <span className={`type-badge type-${tx.type === 'DEPOSIT' ? 'BUY' : 'SELL'}`}>
                          {tx.type === 'DEPOSIT' ? 'Nạp tiền' : 'Rút tiền'}
                        </span>
                      </td>
                      <td style={{ fontSize: '0.85rem' }}>
                        {tx.method === 'BANK_TRANSFER'
                          ? `Ngân hàng (${tx.bankName || 'VN'})`
                          : tx.method === 'VISA_MASTERCARD'
                          ? 'Thẻ Visa/Master'
                          : `Crypto (${tx.network || 'TRC20'})`}
                      </td>
                      <td className="price-cell">${tx.amount?.toLocaleString()}</td>
                      <td className="price-cell" style={{ color: tx.type === 'DEPOSIT' ? 'var(--accent-green)' : '#fff' }}>
                        ${tx.netAmount?.toLocaleString()}
                      </td>
                      <td style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        {new Date(tx.createdAt).toLocaleDateString('vi-VN')}
                      </td>
                      <td>
                        <span className="status-badge-order status-COMPLETED">Thành công</span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentManagement;
