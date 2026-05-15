import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import { PlusCircle, Package, Clock, ChevronRight, Utensils, ShoppingBag, Box, MessageSquare } from 'lucide-react';

const ICON_MAP = {
  Package:     Package,
  Utensils:    Utensils,
  ShoppingBag: ShoppingBag,
  Box:         Box,
};

export default function UMKMForumScreen({ navigate, userRole, globalRequests = [], isLoadingRequests, onOpenRequest }) {

  const totalRequest  = globalRequests.length;
  const menunggu      = globalRequests.filter(r => r.status === 'MENUNGGU').length;
  const selesai       = globalRequests.filter(r => r.status === 'SELESAI').length;

  return (
    <div className="screen-container">
      <Header />
      <div className="scroll-content">
        <div className="page-pad">

          {/* Title + CTA */}
          <div style={{ marginBottom: 'var(--space-4)' }}>
            <h1 style={{ fontSize: 'var(--font-size-2xl)', letterSpacing: '-0.02em', marginBottom: 4 }}>Forum Request</h1>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-foreground-muted)', lineHeight: 'var(--leading-relaxed)' }}>
              Kelola permintaan stok barang Anda ke para supplier
            </p>
          </div>

          <button
            className="btn btn-primary"
            style={{ marginBottom: 'var(--space-5)' }}
            onClick={() => navigate('create-request')}
          >
            <PlusCircle size={17} /> Buat Request Baru
          </button>

          {/* Stats */}
          <div className="stat-grid" style={{ marginBottom: 'var(--space-5)', gridTemplateColumns: '1fr 1fr 1fr' }}>
            <div className="stat-card" style={{ background: 'var(--color-primary-subtle)', borderColor: 'var(--color-primary-muted)' }}>
              <p className="stat-label" style={{ color: 'var(--color-primary)' }}>Total Request</p>
              <p className="stat-value primary">{totalRequest}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Menunggu</p>
              <p className="stat-value">{menunggu}</p>
            </div>
            <div className="stat-card" style={{ background: 'var(--color-success-bg)', borderColor: 'var(--color-success-muted)' }}>
              <p className="stat-label" style={{ color: 'var(--color-success)' }}>Selesai</p>
              <p className="stat-value" style={{ color: 'var(--color-success)' }}>{selesai}</p>
            </div>
          </div>

          {/* Requests list */}
          <div className="section-header">
            <span className="section-title">Permintaan Terakhir</span>
            <span className="section-action">Semua</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', paddingBottom: 'var(--space-5)' }}>
            {isLoadingRequests && (
              <div style={{ textAlign: 'center', padding: 'var(--space-4)', color: 'var(--color-foreground-muted)' }}>Loading...</div>
            )}
            {!isLoadingRequests && globalRequests.length === 0 && (
              <div style={{ textAlign: 'center', padding: 'var(--space-6)', color: 'var(--color-foreground-muted)' }}>
                <Package size={32} style={{ opacity: 0.2, marginBottom: 8 }} />
                <p style={{ fontSize: 'var(--font-size-sm)' }}>Belum ada request. Buat yang pertama!</p>
              </div>
            )}

            {!isLoadingRequests && globalRequests.map((req, i) => {
              const IconComponent = ICON_MAP[req.iconType] || Package;
              const isSelesai = req.status === 'SELESAI';
              return (
                <div
                  key={req._id || i}
                  className="card card-interactive"
                  style={{ padding: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)', opacity: isSelesai ? 0.75 : 1 }}
                  onClick={() => onOpenRequest(req)}
                >
                  {/* Icon */}
                  <div style={{
                    width: 44, height: 44, borderRadius: 'var(--radius-lg)',
                    background: isSelesai ? 'var(--color-success-bg)' : (req.urgent ? 'var(--color-primary-subtle)' : 'var(--color-warning-bg)'),
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                  }}>
                    <IconComponent
                      size={20}
                      color={isSelesai ? 'var(--color-success)' : (req.urgent ? 'var(--color-primary)' : 'var(--color-warning)')}
                    />
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', marginBottom: 3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {req.title}
                    </p>
                    <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-foreground-muted)', marginBottom: 4 }}>{req.qty}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 3, color: 'var(--color-foreground-subtle)' }}>
                      <Clock size={11} />
                      <span style={{ fontSize: 'var(--font-size-xs)' }}>{req.time}</span>
                    </div>
                  </div>

                  {/* Status + chevron */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6, flexShrink: 0 }}>
                    <span className={`badge ${isSelesai ? 'badge-success' : (req.badgeClass || 'badge-warning')}`}>
                      {req.status}
                    </span>
                    <ChevronRight size={15} color="var(--color-border-strong)" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <BottomNav activeTab="forum" navigate={navigate} role={userRole} />
    </div>
  );
}
