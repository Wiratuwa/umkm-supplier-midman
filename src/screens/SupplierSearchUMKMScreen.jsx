import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import { Search, ChevronRight, Star, MapPin } from 'lucide-react';

export default function SupplierSearchUMKMScreen({ navigate, userRole }) {
  const umkms = [
    { name: 'Toko Kopi Maju Jaya', category: 'F&B – Coffee Shop', rating: 4.9, reviews: 48, distance: '2.1 km', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80', open: true },
    { name: 'Bakery Roti Enak', category: 'F&B – Bakery', rating: 4.7, reviews: 31, distance: '4.5 km', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80', open: true },
    { name: 'Resto Ayam Penyet', category: 'F&B – Restaurant', rating: 4.8, reviews: 63, distance: '1.2 km', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80', open: false },
  ];

  return (
    <div className="screen-container">
      <Header avatarSrc="https://i.pravatar.cc/150?img=33" />
      <div className="scroll-content">
        <div className="page-pad">
          <div style={{ marginBottom: 'var(--space-4)' }}>
            <h1 style={{ fontSize: 'var(--font-size-2xl)', letterSpacing: '-0.02em', marginBottom: 4 }}>Cari UMKM</h1>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-foreground-muted)' }}>
              Temukan mitra UMKM untuk menyalurkan produk Anda
            </p>
          </div>

          {/* Search */}
          <div className="search-input-wrap">
            <Search size={16} color="var(--color-foreground-subtle)" style={{ position: 'absolute', left: 'var(--space-4)', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
            <input type="text" className="input" placeholder="Cari nama UMKM atau kategori..." />
          </div>

          {/* Filter chips */}
          <div className="chip-scroll">
            <div className="chip active">Semua</div>
            <div className="chip">F&B</div>
            <div className="chip">Retail</div>
            <div className="chip">Fashion</div>
            <div className="chip">Kerajinan</div>
          </div>

          <div className="section-header">
            <span className="section-title">UMKM Terdekat</span>
            <span className="section-action">Peta</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', paddingBottom: 'var(--space-5)' }}>
            {umkms.map((u, i) => (
              <div key={i} className="card card-interactive"
                style={{ padding: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <div style={{ position: 'relative', flexShrink: 0 }}>
                  <img src={u.image} alt={u.name} style={{ width: 56, height: 56, borderRadius: 'var(--radius-lg)', objectFit: 'cover' }} />
                  <div style={{
                    position: 'absolute', bottom: 2, right: 2,
                    width: 10, height: 10, borderRadius: '50%',
                    background: u.open ? 'var(--color-success)' : 'var(--color-foreground-subtle)',
                    border: '1.5px solid var(--color-surface)'
                  }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', marginBottom: 3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{u.name}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 3 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                      <Star size={11} fill="var(--color-warning)" color="var(--color-warning)" />
                      <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-bold)' }}>{u.rating}</span>
                      <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-foreground-subtle)' }}>({u.reviews})</span>
                    </div>
                    <span style={{ fontSize: 10, color: 'var(--color-foreground-subtle)' }}>·</span>
                    <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-foreground-muted)' }}>{u.category}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 3, color: 'var(--color-foreground-subtle)' }}>
                    <MapPin size={11} />
                    <span style={{ fontSize: 'var(--font-size-xs)' }}>{u.distance}</span>
                    <span style={{ fontSize: 10 }}>·</span>
                    <span style={{ fontSize: 'var(--font-size-xs)', color: u.open ? 'var(--color-success)' : 'var(--color-foreground-subtle)', fontWeight: u.open ? 600 : 400 }}>
                      {u.open ? 'Buka' : 'Tutup'}
                    </span>
                  </div>
                </div>
                <ChevronRight size={16} color="var(--color-border-strong)" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <BottomNav activeTab="cari" navigate={navigate} role={userRole} />
    </div>
  );
}
