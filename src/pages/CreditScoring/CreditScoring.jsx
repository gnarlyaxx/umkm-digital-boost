import { useState } from 'react';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { Wallet, TrendingUp, Building2 } from 'lucide-react';
import Button from '../../components/UI/Button';
import Badge from '../../components/UI/Badge';
import { creditScoreFactors, creditScoreHistory } from '../../data/mockData';
import './CreditScoring.css';

export default function CreditScoring() {
  const [formData, setFormData] = useState({
    qrisVolume: '', socialFollowers: '', socialEngagement: '',
    businessAge: '', revenueRange: '', industry: '',
  });
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleAnalyze = () => {
    setLoading(true);
    setProgress(0);
    setResult(null);
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 15 + 5;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setTimeout(() => {
          setLoading(false);
          setResult({ score: 780, tier: 'Gold', tierClass: 'good' });
        }, 400);
      }
      setProgress(Math.min(p, 100));
    }, 300);
  };

  const getTierBadge = (tier) => {
    const map = { Platinum: 'info', Gold: 'success', Silver: 'warning', Bronze: 'danger' };
    return map[tier] || 'default';
  };

  return (
    <div className="credit-scoring" id="credit-scoring-page">
      <div className="credit-scoring__header">
        <h1 className="credit-scoring__title">AI Credit Scoring</h1>
        <p className="credit-scoring__subtitle">Analisis kredit UMKM berbasis AI menggunakan data QRIS dan sosial media</p>
      </div>

      {/* Input Form */}
      <div className="cs-form-card">
        <h3 className="cs-form-card__title">Data UMKM</h3>
        <div className="cs-form__grid">
          <div className="cs-form__group">
            <label className="cs-form__label">Volume Transaksi QRIS (Rp/bulan)</label>
            <input className="cs-form__input" type="number" name="qrisVolume" placeholder="Contoh: 50000000" value={formData.qrisVolume} onChange={handleChange} />
          </div>
          <div className="cs-form__group">
            <label className="cs-form__label">Followers Social Media</label>
            <input className="cs-form__input" type="number" name="socialFollowers" placeholder="Contoh: 5000" value={formData.socialFollowers} onChange={handleChange} />
          </div>
          <div className="cs-form__group">
            <label className="cs-form__label">Engagement Rate (%)</label>
            <input className="cs-form__input" type="number" name="socialEngagement" placeholder="Contoh: 4.5" value={formData.socialEngagement} onChange={handleChange} />
          </div>
          <div className="cs-form__group">
            <label className="cs-form__label">Usia Bisnis (tahun)</label>
            <input className="cs-form__input" type="number" name="businessAge" placeholder="Contoh: 3" value={formData.businessAge} onChange={handleChange} />
          </div>
          <div className="cs-form__group">
            <label className="cs-form__label">Range Pendapatan</label>
            <select className="cs-form__select" name="revenueRange" value={formData.revenueRange} onChange={handleChange}>
              <option value="">Pilih range</option>
              <option value="lt50">&#60; Rp 50 Juta</option>
              <option value="50-200">Rp 50 - 200 Juta</option>
              <option value="200-500">Rp 200 - 500 Juta</option>
              <option value="gt500">&gt; Rp 500 Juta</option>
            </select>
          </div>
          <div className="cs-form__group">
            <label className="cs-form__label">Industri</label>
            <select className="cs-form__select" name="industry" value={formData.industry} onChange={handleChange}>
              <option value="">Pilih industri</option>
              <option value="fnb">F&amp;B</option>
              <option value="fashion">Fashion</option>
              <option value="tech">Teknologi</option>
              <option value="craft">Kerajinan</option>
              <option value="services">Jasa</option>
              <option value="retail">Retail</option>
            </select>
          </div>
        </div>
        <Button icon={TrendingUp} onClick={handleAnalyze} loading={loading}>
          {loading ? 'Menganalisis...' : 'Analisis Sekarang'}
        </Button>
      </div>

      {/* Loading */}
      {loading && (
        <div className="cs-loading">
          <div className="cs-loading__bar-track">
            <div className="cs-loading__bar-fill" style={{ width: `${progress}%` }} />
          </div>
          <p className="cs-loading__text">AI sedang menganalisis data UMKM...</p>
        </div>
      )}

      {/* Result */}
      {result && (
        <>
          <div className="cs-result">
            <div className="cs-score-card">
              <div className="cs-score__number">{result.score}</div>
              <div className={`cs-score__tier cs-score__tier--${result.tierClass}`}>
                {result.tier}
              </div>
              <p className="cs-score__desc">
                Skor kredit Anda berada di kisaran baik. UMKM Anda layak untuk mendapatkan akses pendanaan dengan bunga kompetitif.
              </p>
            </div>
            <div className="cs-radar-card">
              <h3 className="cs-radar-card__title">Analisis Faktor</h3>
              <ResponsiveContainer width="100%" height={280}>
                <RadarChart data={creditScoreFactors}>
                  <PolarGrid stroke="rgba(255,255,255,0.08)" />
                  <PolarAngleAxis dataKey="factor" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar name="Score" dataKey="value" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.2} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recommendations */}
          <div className="cs-recs">
            <div className="cs-rec-card">
              <div className="cs-rec-card__icon cs-rec-card__icon--1"><Wallet size={24} /></div>
              <div className="cs-rec-card__label">Limit Pinjaman</div>
              <div className="cs-rec-card__value">Rp 150 Juta</div>
            </div>
            <div className="cs-rec-card">
              <div className="cs-rec-card__icon cs-rec-card__icon--2"><TrendingUp size={24} /></div>
              <div className="cs-rec-card__label">Suku Bunga</div>
              <div className="cs-rec-card__value">6.5 - 9%</div>
            </div>
            <div className="cs-rec-card">
              <div className="cs-rec-card__icon cs-rec-card__icon--3"><Building2 size={24} /></div>
              <div className="cs-rec-card__label">Mitra Pendana</div>
              <div className="cs-rec-card__value">5 Lender</div>
            </div>
          </div>
        </>
      )}

      {/* History */}
      <div className="cs-history">
        <h3 className="cs-history__title">Riwayat Scoring</h3>
        <table className="cs-table">
          <thead>
            <tr>
              <th>Bisnis</th>
              <th>Tanggal</th>
              <th>Score</th>
              <th>Tier</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {creditScoreHistory.map(row => (
              <tr key={row.id}>
                <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{row.business}</td>
                <td>{row.date}</td>
                <td style={{ fontWeight: 600 }}>{row.score}</td>
                <td><Badge variant={getTierBadge(row.tier)}>{row.tier}</Badge></td>
                <td><Badge variant={row.status === 'Approved' ? 'success' : 'warning'}>{row.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
