import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import { Search, ChevronRight, Star, MapPin, Tag } from 'lucide-react';

export default function SearchSupplierScreen({ navigate, userRole }) {
  const categories = [
    { name: 'Bahan Pangan', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80' },
    { name: 'Kemasan', image: 'https://images.unsplash.com/photo-1606857521015-7f9fcf423740?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80' },
    { name: 'Logistik', image: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80' },
  ];
  const suppliers = [
    { name: 'PT Berkah Pangan Nusantara', category: 'Bahan Baku Utama', rating: 4.8, reviews: 124, distance: '12.4 km', image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80', verified: true },
    { name: 'Cipta Kemas Modern', category: 'Eco-Packaging', rating: 4.7, reviews: 89, distance: '8.2 km', image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80', verified: true },
    { name: 'Logistik Cepat Mandiri', category: 'Cargo & Last Mile', rating: 4.6, reviews: 67, distance: '6.5 km', image: 'https://images.unsplash.com/photo-1586528116311-ad8ed7c50a63?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80', verified: false },
  ];

  return (
    <div className="screen-container">
      <Header />
      <div className="scroll-content">
        <div className="page-pad">
          {/* Search */}
          <div className="search-input-wrap">
            <Search size={16} color="var(--color-foreground-subtle)" style={{ position: 'absolute', left: 'var(--space-4)', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
            <input type="text" className="input" placeholder="Cari supplier atau produk..." />
          </div>

          {/* Category chips */}
          <div className="chip-scroll">
            <div className="chip active">Semua</div>
            <div className="chip">Bahan Pangan</div>
            <div className="chip">Kemasan</div>
            <div className="chip">Logistik</div>
            <div className="chip">Elektronik</div>
          </div>

          {/* Category Grid */}
          <div className="section-header">
            <span className="section-title">Kategori Barang</span>
            <span className="section-action">Lihat Semua</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)', marginBottom: 'var(--space-5)' }}>
            <div style={{ gridRow: 'span 2', borderRadius: 'var(--radius-xl)', overflow: 'hidden', position: 'relative', height: 200, cursor: 'pointer' }}>
              <img src={categories[0].image} alt={categories[0].name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 50%)' }} />
              <p style={{ position: 'absolute', bottom: 12, left: 12, color: 'white', fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-bold)' }}>{categories[0].name}</p>
            </div>
            {categories.slice(1).map(cat => (
              <div key={cat.name} style={{ borderRadius: 'var(--radius-xl)', overflow: 'hidden', position: 'relative', height: 94, cursor: 'pointer' }}>
                <img src={cat.image} alt={cat.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 60%)' }} />
                <p style={{ position: 'absolute', bottom: 10, left: 10, color: 'white', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-bold)' }}>{cat.name}</p>
              </div>
            ))}
          </div>

          {/* Supplier list */}
          <div className="section-header">
            <span className="section-title">Rekomendasi Supplier</span>
            <ChevronRight size={16} color="var(--color-foreground-muted)" />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', paddingBottom: 'var(--space-5)' }}>
            {suppliers.map((s, i) => (
              <div key={i} className="card card-interactive" onClick={() => navigate('umkm-detail')}
                style={{ padding: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <img src={s.image} alt={s.name} style={{ width: 56, height: 56, borderRadius: 'var(--radius-lg)', objectFit: 'cover', flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', marginBottom: 3 }}>
                    <p style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.name}</p>
                    {s.verified && <span style={{ fontSize: 10, color: 'var(--color-primary)', flexShrink: 0 }}>✓</span>}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 3 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                      <Star size={11} fill="var(--color-warning)" color="var(--color-warning)" />
                      <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-bold)' }}>{s.rating}</span>
                      <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-foreground-subtle)' }}>({s.reviews})</span>
                    </div>
                    <span style={{ fontSize: 10, color: 'var(--color-foreground-subtle)' }}>·</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                      <Tag size={10} color="var(--color-foreground-subtle)" />
                      <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-foreground-muted)' }}>{s.category}</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 3, color: 'var(--color-foreground-subtle)' }}>
                    <MapPin size={11} />
                    <span style={{ fontSize: 'var(--font-size-xs)' }}>{s.distance}</span>
                  </div>
                </div>
                <ChevronRight size={16} color="var(--color-border-strong)" flexShrink={0} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <BottomNav activeTab="cari" navigate={navigate} role={userRole} />
    </div>
  );
}
