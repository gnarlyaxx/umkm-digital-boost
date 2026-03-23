import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import Button from '../../components/UI/Button';
import './Auth.css';

export default function Register() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: '', email: '', password: '', phone: '',
    businessName: '', businessType: '', location: '', npwp: '',
    agreeTerms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const nextStep = () => setStep(s => Math.min(s + 1, 3));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Registrasi berhasil! (demo)');
  };

  return (
    <div className="auth-page" id="register-page">
      <div className="auth-card" style={{ maxWidth: 500 }}>
        <div className="auth-card__logo">
          <div className="auth-card__logo-text">DigitalBoost</div>
        </div>
        <h2 className="auth-card__title">Buat Akun Baru</h2>
        <p className="auth-card__subtitle">Bergabung dengan ribuan UMKM Indonesia</p>

        {/* Step Indicator */}
        <div className="register-steps">
          {[1, 2, 3].map((s, i) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {i > 0 && (
                <div className="register-step__line" style={{ background: s <= step ? 'var(--emerald)' : 'var(--border-primary)' }} />
              )}
              <div className={`register-step ${s === step ? 'register-step--active' : ''} ${s < step ? 'register-step--done' : ''}`}>
                <span className="register-step__dot">
                  {s < step ? <Check size={14} /> : s}
                </span>
              </div>
            </div>
          ))}
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {/* Step 1: Personal */}
          {step === 1 && (
            <div className="auth-form__step">
              <div className="auth-form__group">
                <label className="auth-form__label">Nama Lengkap</label>
                <input className="auth-form__input" name="name" placeholder="Nama lengkap" value={form.name} onChange={handleChange} required />
              </div>
              <div className="auth-form__group" style={{ marginTop: '16px' }}>
                <label className="auth-form__label">Email</label>
                <input className="auth-form__input" type="email" name="email" placeholder="nama@email.com" value={form.email} onChange={handleChange} required />
              </div>
              <div className="auth-form__group" style={{ marginTop: '16px' }}>
                <label className="auth-form__label">Password</label>
                <input className="auth-form__input" type="password" name="password" placeholder="Minimal 8 karakter" value={form.password} onChange={handleChange} required />
              </div>
              <div className="auth-form__group" style={{ marginTop: '16px' }}>
                <label className="auth-form__label">No. Telepon</label>
                <input className="auth-form__input" name="phone" placeholder="08xxxxxxxxxx" value={form.phone} onChange={handleChange} required />
              </div>
              <Button type="button" fullWidth onClick={nextStep} style={{ marginTop: '20px' }}>Lanjut</Button>
            </div>
          )}

          {/* Step 2: Business */}
          {step === 2 && (
            <div className="auth-form__step">
              <div className="auth-form__group">
                <label className="auth-form__label">Nama Bisnis</label>
                <input className="auth-form__input" name="businessName" placeholder="Nama usaha Anda" value={form.businessName} onChange={handleChange} required />
              </div>
              <div className="auth-form__group" style={{ marginTop: '16px' }}>
                <label className="auth-form__label">Tipe Bisnis</label>
                <select className="cs-form__select auth-form__input" name="businessType" value={form.businessType} onChange={handleChange} required>
                  <option value="">Pilih tipe bisnis</option>
                  <option value="fnb">F&amp;B</option>
                  <option value="fashion">Fashion</option>
                  <option value="tech">Teknologi</option>
                  <option value="craft">Kerajinan</option>
                  <option value="services">Jasa</option>
                  <option value="retail">Retail</option>
                </select>
              </div>
              <div className="auth-form__group" style={{ marginTop: '16px' }}>
                <label className="auth-form__label">Lokasi</label>
                <input className="auth-form__input" name="location" placeholder="Kota / Kabupaten" value={form.location} onChange={handleChange} required />
              </div>
              <div className="auth-form__group" style={{ marginTop: '16px' }}>
                <label className="auth-form__label">NPWP (opsional)</label>
                <input className="auth-form__input" name="npwp" placeholder="xx.xxx.xxx.x-xxx.xxx" value={form.npwp} onChange={handleChange} />
              </div>
              <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                <Button type="button" variant="secondary" fullWidth onClick={prevStep}>Kembali</Button>
                <Button type="button" fullWidth onClick={nextStep}>Lanjut</Button>
              </div>
            </div>
          )}

          {/* Step 3: Confirm */}
          {step === 3 && (
            <div className="auth-form__step">
              <div style={{
                background: 'var(--bg-glass)',
                borderRadius: 'var(--radius-md)',
                padding: 'var(--sp-5)',
                marginBottom: 'var(--sp-5)',
              }}>
                <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  <strong style={{ color: 'var(--text-primary)' }}>Nama:</strong> {form.name || '-'}
                </p>
                <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  <strong style={{ color: 'var(--text-primary)' }}>Email:</strong> {form.email || '-'}
                </p>
                <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  <strong style={{ color: 'var(--text-primary)' }}>Bisnis:</strong> {form.businessName || '-'} ({form.businessType || '-'})
                </p>
                <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--text-primary)' }}>Lokasi:</strong> {form.location || '-'}
                </p>
              </div>
              <label className="auth-form__checkbox" style={{ marginBottom: '16px' }}>
                <input type="checkbox" name="agreeTerms" checked={form.agreeTerms} onChange={handleChange} />
                Saya setuju dengan Syarat &amp; Ketentuan dan Kebijakan Privasi
              </label>
              <div style={{ display: 'flex', gap: '12px' }}>
                <Button type="button" variant="secondary" fullWidth onClick={prevStep}>Kembali</Button>
                <Button type="submit" fullWidth disabled={!form.agreeTerms}>Daftar</Button>
              </div>
            </div>
          )}
        </form>

        <div className="auth-footer">
          Sudah punya akun? <Link to="/login">Masuk</Link>
        </div>
      </div>
    </div>
  );
}
