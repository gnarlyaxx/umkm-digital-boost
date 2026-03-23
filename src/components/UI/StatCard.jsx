import * as Icons from 'lucide-react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import './StatCard.css';

export default function StatCard({ label, value, trend, up, icon }) {
  const IconComponent = Icons[icon] || Icons.BarChart3;

  return (
    <div className="stat-card">
      <div className="stat-card__accent" />
      <div className="stat-card__header">
        <div className="stat-card__icon-wrap">
          <IconComponent size={22} />
        </div>
        <div className={`stat-card__trend stat-card__trend--${up ? 'up' : 'down'}`}>
          {up ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {trend}
        </div>
      </div>
      <div className="stat-card__value">{value}</div>
      <div className="stat-card__label">{label}</div>
    </div>
  );
}
