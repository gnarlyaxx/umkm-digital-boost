import { Github, Twitter, Instagram, Linkedin } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" id="main-footer">
      <div className="footer__grid">
        <div>
          <div className="footer__brand-name">DigitalBoost</div>
          <p className="footer__brand-desc">
            Platform terintegrasi untuk memberdayakan UMKM Indonesia melalui AI Credit Scoring, Creative Marketplace, dan Gig Economy.
          </p>
        </div>
        <div>
          <h4 className="footer__col-title">Produk</h4>
          <ul className="footer__links">
            <li><a href="#/credit-scoring">AI Credit Scoring</a></li>
            <li><a href="#/marketplace">Marketplace</a></li>
            <li><a href="#/gig-economy">Gig Economy</a></li>
            <li><a href="#">QRIS Integration</a></li>
          </ul>
        </div>
        <div>
          <h4 className="footer__col-title">Resources</h4>
          <ul className="footer__links">
            <li><a href="#">Dokumentasi</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Support</a></li>
          </ul>
        </div>
        <div>
          <h4 className="footer__col-title">Perusahaan</h4>
          <ul className="footer__links">
            <li><a href="#">Tentang Kami</a></li>
            <li><a href="#">Karir</a></li>
            <li><a href="#">Kebijakan Privasi</a></li>
            <li><a href="#">Syarat & Ketentuan</a></li>
          </ul>
        </div>
      </div>
      <div className="footer__bottom">
        <p className="footer__copy">&copy; 2026 DigitalBoost UMKM. All rights reserved.</p>
        <div className="footer__socials">
          <a href="#" className="footer__social-link" aria-label="GitHub"><Github size={18} /></a>
          <a href="#" className="footer__social-link" aria-label="Twitter"><Twitter size={18} /></a>
          <a href="#" className="footer__social-link" aria-label="Instagram"><Instagram size={18} /></a>
          <a href="#" className="footer__social-link" aria-label="LinkedIn"><Linkedin size={18} /></a>
        </div>
      </div>
    </footer>
  );
}
