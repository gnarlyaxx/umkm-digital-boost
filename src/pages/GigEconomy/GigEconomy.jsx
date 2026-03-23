import { useState } from 'react';
import { MapPin, Clock, DollarSign, Star, Send, Plus } from 'lucide-react';
import Button from '../../components/UI/Button';
import Badge from '../../components/UI/Badge';
import { jobListings, talentProfiles } from '../../data/mockData';
import './GigEconomy.css';

function MatchScoreCircle({ score }) {
  const r = 28;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const color = score >= 90 ? 'var(--emerald)' : score >= 75 ? 'var(--cyan)' : 'var(--amber)';

  return (
    <div className="match-score">
      <div className="match-score__circle">
        <svg viewBox="0 0 64 64">
          <circle className="track" cx="32" cy="32" r={r} />
          <circle className="fill" cx="32" cy="32" r={r} stroke={color} strokeDasharray={circ} strokeDashoffset={offset} />
        </svg>
        <span style={{ color }}>{score}%</span>
      </div>
      <span className="match-score__label">AI Match</span>
    </div>
  );
}

export default function GigEconomy() {
  const [tab, setTab] = useState('jobs');
  const [jobType, setJobType] = useState('all');
  const [location, setLocation] = useState('all');

  const filteredJobs = jobListings.filter(j => {
    if (jobType !== 'all' && j.type !== jobType) return false;
    if (location !== 'all' && !j.location.toLowerCase().includes(location)) return false;
    return true;
  });

  return (
    <div className="gig-economy" id="gig-economy-page">
      <div className="gig__header">
        <h1 className="gig__title">Gig Economy</h1>
        <p className="gig__subtitle">Cari pekerjaan atau talenta terbaik untuk proyek digital Anda</p>
      </div>

      {/* Tabs */}
      <div className="gig__tabs">
        {[
          { id: 'jobs', label: 'Cari Pekerjaan' },
          { id: 'talent', label: 'Cari Talenta' },
          { id: 'post', label: 'Posting Job' },
        ].map(t => (
          <button
            key={t.id}
            className={`gig__tab ${tab === t.id ? 'gig__tab--active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Find Jobs Tab */}
      {tab === 'jobs' && (
        <>
          <div className="gig__filters">
            <select className="cs-form__select gig__filter-select" value={jobType} onChange={e => setJobType(e.target.value)}>
              <option value="all">Semua Tipe</option>
              <option value="Freelance">Freelance</option>
              <option value="Contract">Contract</option>
              <option value="Full-time">Full-time</option>
            </select>
            <select className="cs-form__select gig__filter-select" value={location} onChange={e => setLocation(e.target.value)}>
              <option value="all">Semua Lokasi</option>
              <option value="remote">Remote</option>
              <option value="jakarta">Jakarta</option>
              <option value="bandung">Bandung</option>
              <option value="surabaya">Surabaya</option>
            </select>
          </div>

          <div className="gig__jobs">
            {filteredJobs.map((job, idx) => (
              <div key={job.id} className="job-card" style={{ animationDelay: `${idx * 0.08}s` }}>
                <div className="job-card__main">
                  <div className="job-card__top">
                    <span className="job-card__title">{job.title}</span>
                    <Badge variant={job.type === 'Freelance' ? 'info' : job.type === 'Contract' ? 'warning' : 'success'}>
                      {job.type}
                    </Badge>
                  </div>
                  <div className="job-card__company">{job.company}</div>
                  <div className="job-card__meta">
                    <span className="job-card__meta-item"><MapPin size={14} /> {job.location}</span>
                    <span className="job-card__meta-item"><DollarSign size={14} /> {job.payRange}</span>
                    <span className="job-card__meta-item"><Clock size={14} /> {job.posted}</span>
                  </div>
                  <div className="job-card__skills">
                    {job.skills.map(skill => (
                      <Badge key={skill} variant="purple">{skill}</Badge>
                    ))}
                  </div>
                  <p className="job-card__desc">{job.description}</p>
                </div>
                <MatchScoreCircle score={job.matchScore} />
              </div>
            ))}
          </div>
        </>
      )}

      {/* Find Talent Tab */}
      {tab === 'talent' && (
        <div className="gig__talents">
          {talentProfiles.map((talent, idx) => (
            <div key={talent.id} className="talent-card" style={{ animationDelay: `${idx * 0.08}s` }}>
              <div className="talent-card__avatar">{talent.avatar}</div>
              <div className="talent-card__name">{talent.name}</div>
              <p className="talent-card__bio">{talent.bio}</p>
              <div className="talent-card__skills">
                {talent.skills.map(s => <Badge key={s} variant="info">{s}</Badge>)}
              </div>
              <div className="talent-card__stats">
                <div>
                  <div className="talent-card__stat-value"><Star size={14} style={{ color: 'var(--amber)', verticalAlign: 'middle' }} /> {talent.rating}</div>
                  <div className="talent-card__stat-label">Rating</div>
                </div>
                <div>
                  <div className="talent-card__stat-value">{talent.completedJobs}</div>
                  <div className="talent-card__stat-label">Proyek</div>
                </div>
                <div>
                  <div className="talent-card__stat-value" style={{ fontSize: 'var(--fs-sm)' }}>{talent.hourlyRate}</div>
                  <div className="talent-card__stat-label">Rate</div>
                </div>
              </div>
              <Button fullWidth variant="outline" icon={Send} size="sm">Hubungi</Button>
            </div>
          ))}
        </div>
      )}

      {/* Post Job Tab */}
      {tab === 'post' && (
        <div className="gig__post-form">
          <h3 className="gig__post-title">Posting Pekerjaan Baru</h3>
          <div className="gig__post-grid">
            <div className="gig__post-group">
              <label className="gig__post-label">Judul Pekerjaan</label>
              <input className="cs-form__input" placeholder="Contoh: Social Media Manager" />
            </div>
            <div className="gig__post-group">
              <label className="gig__post-label">Tipe Pekerjaan</label>
              <select className="cs-form__select">
                <option value="">Pilih tipe</option>
                <option>Freelance</option>
                <option>Contract</option>
                <option>Full-time</option>
              </select>
            </div>
            <div className="gig__post-group">
              <label className="gig__post-label">Budget / Gaji</label>
              <input className="cs-form__input" placeholder="Contoh: Rp 3-5 Juta/bulan" />
            </div>
            <div className="gig__post-group">
              <label className="gig__post-label">Lokasi</label>
              <input className="cs-form__input" placeholder="Contoh: Jakarta (Remote)" />
            </div>
            <div className="gig__post-group gig__post-group--full">
              <label className="gig__post-label">Deskripsi Pekerjaan</label>
              <textarea className="cs-form__input gig__post-textarea" placeholder="Jelaskan detail pekerjaan, tanggung jawab, dan kualifikasi yang dibutuhkan..." />
            </div>
            <div className="gig__post-group gig__post-group--full">
              <label className="gig__post-label">Skills yang Dibutuhkan</label>
              <input className="cs-form__input" placeholder="Contoh: React, Node.js, UI/UX (pisahkan dengan koma)" />
            </div>
          </div>
          <Button icon={Plus}>Posting Pekerjaan</Button>
        </div>
      )}
    </div>
  );
}
