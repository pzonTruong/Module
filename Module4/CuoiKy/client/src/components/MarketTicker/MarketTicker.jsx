import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, TrendingDown } from 'lucide-react';
import api from '../../services/api';
import './MarketTicker.css';

const MarketTicker = () => {
  const [cryptos, setCryptos] = useState([]);

  useEffect(() => {
    const loadTicker = async () => {
      try {
        const res = await api.get('/crypto?limit=10');
        if (res.data.success) {
          setCryptos(res.data.data);
        }
      } catch (err) {
        console.error('Ticker load error:', err);
      }
    };
    loadTicker();
  }, []);

  if (!cryptos.length) return null;

  // Duplicate items for continuous marquee loop
  const tickerItems = [...cryptos, ...cryptos];

  return (
    <div className="ticker-container">
      <div className="ticker-badge">LIVE 24H</div>
      <div className="ticker-track">
        {tickerItems.map((coin, index) => {
          const isPos = coin.change24h >= 0;
          return (
            <Link
              to={`/charts?symbol=${coin.symbol}`}
              key={`${coin.symbol}-${index}`}
              className="ticker-item"
            >
              <img src={coin.icon} alt={coin.name} className="ticker-icon" />
              <span className="ticker-symbol">{coin.symbol}</span>
              <span className="ticker-price">${coin.currentPrice?.toLocaleString()}</span>
              <span className={`ticker-change ${isPos ? 'up' : 'down'}`}>
                {isPos ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {isPos ? '+' : ''}
                {coin.change24h}%
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default MarketTicker;
