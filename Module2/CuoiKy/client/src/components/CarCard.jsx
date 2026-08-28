import React, { useState } from 'react';
import { Heart, Fuel, Users, Settings, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CarCard({ car }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="car-card">
      <div className="car-header">
        <div>
          <h3 className="car-name">{car.name}</h3>
          <p className="car-type">{car.type}</p>
        </div>
        <button
          onClick={() => setLiked(!liked)}
          style={{ background: 'none', color: liked ? '#ED3F3F' : '#90A3BF' }}
        >
          <Heart size={20} fill={liked ? '#ED3F3F' : 'none'} />
        </button>
      </div>

      <img src={car.image} alt={car.name} className="car-img" />

      <div className="car-specs">
        <span className="spec-item">
          <Fuel size={16} /> {car.fuel}
        </span>
        <span className="spec-item">
          <Settings size={16} /> {car.transmission}
        </span>
        <span className="spec-item">
          <Users size={16} /> {car.capacity}
        </span>
      </div>

      <div className="car-footer">
        <div>
          <div className="car-price">
            ${car.pricePerDay.toFixed(2)}/ <span>ngày</span>
          </div>
          {car.oldPrice && (
            <span className="old-price">${car.oldPrice.toFixed(2)}</span>
          )}
        </div>
        <Link to={`/car/${car.id}`} className="btn-primary">
          Thuê Ngay
        </Link>
      </div>
    </div>
  );
}
