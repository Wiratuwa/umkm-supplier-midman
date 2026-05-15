import Header from '../components/Header';
import { Store, Banknote, MapPin, MessageCircle, Star, CheckCircle } from 'lucide-react';

export default function RequirementDetailsScreen({ navigate }) {
  return (
    <div className="screen-container">
      <Header
        type="detail"
        title="Detail Permintaan"
        onBack={() => navigate('umkm-search')}
        showShare={true}
      />
      <div className="scroll-content">
        {/* Hero Image */}
        <div style={{ width: '100%', height: 210, overflow: 'hidden', position: 'relative', flexShrink: 0 }}>
          <img
            src="https://images.unsplash.com/photo-1606857521015-7f9fcf423740?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
            alt="Kardus"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 50%)' }} />
          <div style={{ position: 'absolute', top: 14, right: 14 }}>
            <span className="badge badge-success"><CheckCircle size={11} /> Aktif</span>
          </div>
        </div>

        <div className="page-pad">
          {/* Tags */}
          <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap', marginBottom: 'var(--space-3)' }}>
            <span className="badge badge-primary">Logistik & Packaging</span>
            <span className="badge badge-neutral">Dibuat 2 jam lalu</span>
          </div>

          <h1 style={{ fontSize: 'var(--font-size-2xl)', letterSpacing: '-0.02em', lineHeight: 'var(--leading-snug)', marginBottom: 'var(--space-2)' }}>
            Kardus Corrugated Custom — 5.000 Pcs
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 'var(--space-4)' }}>
            <img src="https://i.pravatar.cc/150?img=11" alt="Budi" className="avatar avatar-sm" style={{ border: '1.5px solid var(--color-border)' }} />
            <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-foreground-muted)' }}>Toko Kopi Maju Jaya</span>
            <span style={{ fontSize: 10, color: 'var(--color-foreground-subtle)' }}>·</span>
            <span className="badge badge-success" style={{ fontSize: 10 }}><CheckCircle size={10} /> Verified</span>
          </div>

          {/* Budget */}
          <div className="card" style={{
            background: 'var(--color-primary-subtle)',
            border: '1px solid var(--color-primary-muted)',
            display: 'flex', alignItems: 'center', gap: 'var(--space-4)',
            marginBottom: 'var(--space-5)'
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: 'var(--radius-md)',
              background: 'var(--color-surface)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: 'var(--shadow-xs)', flexShrink: 0
            }}>
              <Banknote size={22} color="var(--color-primary)" />
            </div>
            <div>
              <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-primary)', fontWeight: 'var(--font-weight-semibold)', marginBottom: 3 }}>Estimasi Budget</p>
              <p style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-extrabold)', color: 'var(--color-primary)', letterSpacing: '-0.02em' }}>
                Rp 12,5 – 15 Juta
              </p>
            </div>
          </div>

          <div className="divider" />

          {/* Description */}
          <h3 style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-foreground-subtle)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 'var(--space-3)' }}>
            Deskripsi
          </h3>
          <p style={{ fontSize: 'var(--font-size-base)', lineHeight: 'var(--leading-relaxed)', color: 'var(--color-foreground)', marginBottom: 'var(--space-5)' }}>
            Kami membutuhkan supplier kardus packaging corrugated yang dapat melakukan kustomisasi desain logo kami. Kardus ini akan digunakan untuk pengiriman kopi sangrai ke seluruh Indonesia dan harus tahan beban hingga 2kg.
          </p>

          {/* Specs */}
          <h3 style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-foreground-subtle)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 'var(--space-3)' }}>
            Spesifikasi Teknis
          </h3>
          <div className="card" style={{ padding: 0, marginBottom: 'var(--space-5)' }}>
            {[
              ['Dimensi', '20cm × 15cm × 10cm'],
              ['Bahan', 'E-Flute Single Wall'],
              ['Warna Cetak', '2 Warna (Hitam & Gold)'],
              ['Batas Waktu', '15 Oktober 2023'],
            ].map(([label, value], i, a) => (
              <div key={label} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: 'var(--space-3) var(--space-4)',
                borderBottom: i < a.length - 1 ? '1px solid var(--color-border)' : 'none'
              }}>
                <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-foreground-muted)' }}>{label}</span>
                <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)' }}>{value}</span>
              </div>
            ))}
          </div>

          {/* Location */}
          <h3 style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-foreground-subtle)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 'var(--space-3)' }}>
            Lokasi Pengiriman
          </h3>
          <div className="card" style={{ display: 'flex', gap: 'var(--space-3)', marginBottom: 'var(--space-5)' }}>
            <div className="list-icon" style={{ background: 'var(--color-primary-subtle)', flexShrink: 0 }}>
              <MapPin size={17} color="var(--color-primary)" />
            </div>
            <div>
              <p style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', marginBottom: 4 }}>Gudang Utama – Bandung</p>
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-foreground-muted)', lineHeight: 'var(--leading-relaxed)' }}>
                Jl. Soekarno Hatta No. 452, Bandung, Jawa Barat
              </p>
            </div>
          </div>

          {/* Profil UMKM */}
          <h3 style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-foreground-subtle)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 'var(--space-3)' }}>
            Profil Pemilik
          </h3>
          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', background: 'var(--color-background)', marginBottom: 'var(--space-8)' }}>
            <img src="https://i.pravatar.cc/150?img=11" alt="Avatar" className="avatar avatar-md" />
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)' }}>Budi Santoso</p>
              <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-primary)', fontWeight: 'var(--font-weight-medium)' }}>Verifikasi Terjamin</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <Star size={13} fill="var(--color-warning)" color="var(--color-warning)" />
              <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-bold)' }}>4.9</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky CTA */}
      <div style={{
        position: 'sticky', bottom: 0, width: '100%',
        padding: 'var(--space-4) var(--page-padding-x)',
        background: 'rgba(255,255,255,0.97)',
        borderTop: '1px solid var(--color-border)',
        backdropFilter: 'blur(8px)',
        zIndex: 'var(--z-sticky)'
      }}>
        <button 
          className="btn btn-primary btn-lg"
          onClick={() => {
            const text = encodeURIComponent('Halo, Saya Budi Santoso mau ...');
            window.open(`https://wa.me/6285283109104?text=${text}`, '_blank');
          }}
        >
          <MessageCircle size={18} /> Hubungi Supplier
        </button>
      </div>
    </div>
  );
}
