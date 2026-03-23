import { useState } from 'react';
import { Search, Star, ShoppingCart, Check } from 'lucide-react';
import * as Icons from 'lucide-react';
import Button from '../../components/UI/Button';
import Badge from '../../components/UI/Badge';
import Modal from '../../components/UI/Modal';
import { services, serviceCategories } from '../../data/mockData';
import './Marketplace.css';

const wallets = ['GoPay', 'OVO', 'Dana', 'ShopeePay'];

export default function Marketplace() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('popular');
  const [selectedService, setSelectedService] = useState(null);
  const [orderStep, setOrderStep] = useState(0); // 0=browse, 1=detail, 2=payment, 3=confirm
  const [selectedWallet, setSelectedWallet] = useState('');

  const filtered = services
    .filter(s => activeCategory === 'all' || s.category === activeCategory)
    .filter(s => s.title.toLowerCase().includes(search.toLowerCase()));

  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'price-low') return a.price - b.price;
    if (sort === 'price-high') return b.price - a.price;
    if (sort === 'rating') return b.rating - a.rating;
    return b.reviews - a.reviews;
  });

  const formatPrice = (p) => `Rp ${(p).toLocaleString('id-ID')}`;

  const handleOrder = (service) => {
    setSelectedService(service);
    setOrderStep(1);
  };

  const handleCloseModal = () => {
    setSelectedService(null);
    setOrderStep(0);
    setSelectedWallet('');
  };

  const steps = ['Detail', 'Pembayaran', 'Konfirmasi'];

  return (
    <div className="marketplace" id="marketplace-page">
      <div className="marketplace__header">
        <h1 className="marketplace__title">Creative Marketplace</h1>
        <p className="marketplace__subtitle">Temukan jasa kreatif terbaik untuk UMKM Anda</p>
      </div>

      {/* Categories */}
      <div className="mp-categories">
        {serviceCategories.map(cat => {
          const CatIcon = Icons[cat.icon] || Icons.LayoutGrid;
          return (
            <button
              key={cat.id}
              className={`mp-cat-chip ${activeCategory === cat.id ? 'mp-cat-chip--active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              <CatIcon size={16} />
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* Filters */}
      <div className="mp-filters">
        <div className="mp-search">
          <Search size={16} className="mp-search__icon" />
          <input
            className="mp-search__input"
            placeholder="Cari layanan..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select className="mp-sort cs-form__select" value={sort} onChange={e => setSort(e.target.value)}>
          <option value="popular">Terpopuler</option>
          <option value="rating">Rating Tertinggi</option>
          <option value="price-low">Harga Terendah</option>
          <option value="price-high">Harga Tertinggi</option>
        </select>
      </div>

      {/* Service Grid */}
      {sorted.length > 0 ? (
        <div className="mp-grid">
          {sorted.map((service, idx) => (
            <div
              key={service.id}
              className="service-card"
              style={{ animationDelay: `${idx * 0.05}s` }}
              onClick={() => handleOrder(service)}
            >
              <div className="service-card__image">
                {(() => { const SIcon = Icons[serviceCategories.find(c => c.id === service.category)?.icon] || Icons.Package; return <SIcon size={48} />; })()}
              </div>
              <div className="service-card__body">
                <div className="service-card__title">{service.title}</div>
                <div className="service-card__seller">
                  <div className="service-card__seller-avatar">{service.seller.avatar}</div>
                  <span className="service-card__seller-name">{service.seller.name}</span>
                  <Badge variant="purple">{service.seller.level}</Badge>
                </div>
                <div className="service-card__footer">
                  <span className="service-card__price">{formatPrice(service.price)}</span>
                  <span className="service-card__rating">
                    <Star size={14} fill="#f59e0b" />
                    {service.rating}
                    <span className="service-card__reviews">({service.reviews})</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mp-empty">
          <p>Tidak ada layanan ditemukan.</p>
        </div>
      )}

      {/* Detail/Order Modal */}
      <Modal
        isOpen={!!selectedService}
        onClose={handleCloseModal}
        title={orderStep === 1 ? selectedService?.title : orderStep === 2 ? 'Pembayaran' : 'Konfirmasi'}
        size="md"
      >
        {selectedService && (
          <>
            {/* Step Indicator */}
            <div className="mp-order-steps">
              {steps.map((step, i) => (
                <div key={step} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {i > 0 && <div className="mp-order-step__line" style={{ background: i <= orderStep - 1 ? 'var(--cyan)' : 'var(--border-primary)' }} />}
                  <div className={`mp-order-step ${i + 1 === orderStep ? 'mp-order-step--active' : ''} ${i + 1 < orderStep ? 'mp-order-step--done' : ''}`}>
                    <span className="mp-order-step__num">
                      {i + 1 < orderStep ? <Check size={12} /> : i + 1}
                    </span>
                    <span>{step}</span>
                  </div>
                </div>
              ))}
            </div>

            {orderStep === 1 && (
              <>
                <div className="mp-detail__tags">
                  {selectedService.tags.map(tag => (
                    <Badge key={tag} variant="info">{tag}</Badge>
                  ))}
                </div>
                <p className="mp-detail__desc">{selectedService.description}</p>
                <div className="mp-detail__seller-info">
                  <div className="mp-detail__seller-avatar">{selectedService.seller.avatar}</div>
                  <div className="mp-detail__seller-meta">
                    <h4>{selectedService.seller.name}</h4>
                    <p>{selectedService.seller.level} Seller</p>
                  </div>
                </div>
                <div className="mp-detail__footer">
                  <span className="mp-detail__price">{formatPrice(selectedService.price)}</span>
                  <Button icon={ShoppingCart} onClick={() => setOrderStep(2)}>Order Sekarang</Button>
                </div>
              </>
            )}

            {orderStep === 2 && (
              <div className="mp-payment">
                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--sp-4)' }}>
                  Total: <strong style={{ color: 'var(--emerald)', fontSize: 'var(--fs-2xl)' }}>{formatPrice(selectedService.price)}</strong>
                </p>
                <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--fs-sm)', marginBottom: 'var(--sp-4)' }}>Pilih metode pembayaran:</p>
                <div className="mp-payment__wallets">
                  {wallets.map(w => (
                    <button
                      key={w}
                      className={`mp-wallet-btn ${selectedWallet === w ? 'mp-wallet-btn--selected' : ''}`}
                      onClick={() => setSelectedWallet(w)}
                    >
                      {w}
                    </button>
                  ))}
                </div>
                <Button fullWidth onClick={() => setOrderStep(3)} disabled={!selectedWallet}>
                  Bayar dengan {selectedWallet || '...'}
                </Button>
              </div>
            )}

            {orderStep === 3 && (
              <div style={{ textAlign: 'center', padding: 'var(--sp-8) 0' }}>
                <div style={{
                  width: '64px', height: '64px', borderRadius: '50%',
                  background: 'var(--emerald-soft)', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto var(--sp-5)',
                }}>
                  <Check size={32} color="var(--emerald)" />
                </div>
                <h3 style={{ marginBottom: 'var(--sp-3)' }}>Pembayaran Berhasil!</h3>
                <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--fs-sm)', marginBottom: 'var(--sp-6)' }}>
                  Order untuk <strong>{selectedService.title}</strong> telah dikonfirmasi.<br />
                  Seller akan segera menghubungi Anda.
                </p>
                <Button onClick={handleCloseModal}>Kembali ke Marketplace</Button>
              </div>
            )}
          </>
        )}
      </Modal>
    </div>
  );
}
