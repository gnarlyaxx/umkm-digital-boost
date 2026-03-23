import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, Chrome, Facebook } from 'lucide-react';
import Button from '../../components/UI/Button';
import './Auth.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Login berhasil! (demo)');
  };

  return (
    <div className="auth-page" id="login-page">
      <div className="auth-card">
        <div className="auth-card__logo">
          <div className="auth-card__logo-text">DigitalBoost</div>
        </div>
        <h2 className="auth-card__title">Selamat Datang</h2>
        <p className="auth-card__subtitle">Masuk ke akun UMKM Digital Boost Anda</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-form__group">
            <label className="auth-form__label">Email</label>
            <input
              className="auth-form__input"
              type="email"
              placeholder="nama@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="auth-form__group">
            <label className="auth-form__label">Password</label>
            <input
              className="auth-form__input"
              type="password"
              placeholder="Masukkan password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="auth-form__row">
            <label className="auth-form__checkbox">
              <input type="checkbox" /> Ingat saya
            </label>
            <a href="#" className="auth-form__forgot">Lupa password?</a>
          </div>
          <Button type="submit" fullWidth>Masuk</Button>

          <div className="auth-divider">
            <span className="auth-divider__line" />
            <span className="auth-divider__text">atau</span>
            <span className="auth-divider__line" />
          </div>

          <div className="auth-social">
            <button type="button" className="auth-social__btn">
              <Chrome size={18} /> Google
            </button>
            <button type="button" className="auth-social__btn">
              <Facebook size={18} /> Facebook
            </button>
          </div>
        </form>

        <div className="auth-footer">
          Belum punya akun? <Link to="/register">Daftar sekarang</Link>
        </div>
      </div>
    </div>
  );
}
