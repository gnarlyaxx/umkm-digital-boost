import { Link } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import * as Icons from 'lucide-react';
import StatCard from '../../components/UI/StatCard';
import { dashboardStats, recentActivity, chartData, quickAccessCards } from '../../data/mockData';
import './Dashboard.css';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'rgba(18, 18, 26, 0.95)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '10px',
        padding: '12px 16px',
        fontSize: '13px',
      }}>
        <p style={{ color: '#94a3b8', marginBottom: '6px' }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color, margin: '2px 0' }}>
            {p.name}: {p.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  return (
    <div className="dashboard" id="dashboard-page">
      <div className="dashboard__header">
        <h1 className="dashboard__title">Dashboard</h1>
        <p className="dashboard__subtitle">Overview platform UMKM Digital Boost</p>
      </div>

      {/* Stat Cards */}
      <div className="dashboard__stats">
        {dashboardStats.map(stat => (
          <StatCard key={stat.id} {...stat} />
        ))}
      </div>

      {/* Quick Access */}
      <div className="dashboard__quick-access">
        {quickAccessCards.map(card => {
          const IconComp = Icons[card.icon] || Icons.Star;
          return (
            <Link to={card.link} key={card.id} className="quick-card">
              <div className={`quick-card__icon quick-card__icon--${card.color}`}>
                <IconComp size={24} />
              </div>
              <div className="quick-card__title">{card.title}</div>
              <div className="quick-card__desc">{card.description}</div>
            </Link>
          );
        })}
      </div>

      {/* Chart + Activity */}
      <div className="dashboard__row">
        <div className="dashboard__chart-card">
          <h3 className="dashboard__chart-title">Volume Transaksi & Credit Score</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id="gradTx" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradCs" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="transactions" name="Transaksi" stroke="#06b6d4" fill="url(#gradTx)" strokeWidth={2} />
              <Area type="monotone" dataKey="creditScores" name="Credit Scores" stroke="#8b5cf6" fill="url(#gradCs)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="activity-feed">
          <h3 className="activity-feed__title">Aktivitas Terbaru</h3>
          <div className="activity-feed__list">
            {recentActivity.map(item => (
              <div key={item.id} className="activity-item">
                <div className={`activity-item__avatar activity-item__avatar--${item.type}`}>
                  {item.avatar}
                </div>
                <div className="activity-item__content">
                  <div className="activity-item__desc">{item.description}</div>
                  <div className="activity-item__meta">{item.user} • {item.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
