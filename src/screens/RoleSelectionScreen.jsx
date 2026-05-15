import { Store, Truck, ArrowRight, Smartphone } from 'lucide-react';

export default function RoleSelectionScreen({ navigate, setUserRole }) {
  const handleRoleSelect = (role) => {
    setUserRole(role);
    navigate(role === 'umkm' ? 'umkm-search' : 'supplier-search');
  };

  return (
    <div className="screen-container surface" style={{ height: '100vh', overflowY: 'auto' }}>
      <div style={{ padding: 'var(--space-8) var(--page-padding-x)', display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-8)', marginTop: 'var(--space-6)' }}>
          <div style={{
            width: 64, height: 64,
            borderRadius: 20,
            background: 'var(--color-primary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto var(--space-5) auto',
            boxShadow: '0 8px 24px color-mix(in srgb, var(--color-primary) 30%, transparent)'
          }}>
            <Smartphone size={32} color="white" strokeWidth={2} />
          </div>
          <h1 style={{ fontSize: 'var(--font-size-2xl)', letterSpacing: '-0.02em', marginBottom: 'var(--space-2)' }}>
            Pilih Peran Anda
          </h1>
          <p style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-foreground-muted)', lineHeight: 'var(--leading-relaxed)' }}>
            Kami akan menyesuaikan pengalaman Anda berdasarkan peran yang dipilih.
          </p>
        </div>

        {/* Role Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginBottom: 'var(--space-5)' }}>
          {/* UMKM Card */}
          <div
            onClick={() => handleRoleSelect('umkm')}
            className="card card-interactive"
            style={{ padding: 'var(--space-5)', border: '1.5px solid var(--color-border)' }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-4)' }}>
              <div style={{
                width: 48, height: 48, borderRadius: 'var(--radius-lg)',
                background: 'var(--color-primary-subtle)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0
              }}>
                <Store size={22} color="var(--color-primary)" strokeWidth={2} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-1)' }}>
                  <h2 style={{ fontSize: 'var(--font-size-lg)', letterSpacing: '-0.01em' }}>Saya UMKM</h2>
                  <span className="badge badge-primary" style={{ fontSize: '10px' }}>Pembeli</span>
                </div>
                <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-foreground-muted)', lineHeight: 'var(--leading-relaxed)' }}>
                  Temukan dan hubungi supplier berkualitas untuk memenuhi kebutuhan stok bisnis Anda.
                </p>
              </div>
              <ArrowRight size={18} color="var(--color-foreground-subtle)" style={{ marginTop: 4, flexShrink: 0 }} />
            </div>
          </div>

          {/* Supplier Card */}
          <div
            onClick={() => handleRoleSelect('supplier')}
            className="card card-interactive"
            style={{ padding: 'var(--space-5)', border: '1.5px solid var(--color-border)' }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-4)' }}>
              <div style={{
                width: 48, height: 48, borderRadius: 'var(--radius-lg)',
                background: 'var(--color-secondary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0
              }}>
                <Truck size={22} color="var(--color-primary)" strokeWidth={2} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-1)' }}>
                  <h2 style={{ fontSize: 'var(--font-size-lg)', letterSpacing: '-0.01em' }}>Saya Supplier</h2>
                  <span className="badge badge-neutral" style={{ fontSize: '10px' }}>Penyedia</span>
                </div>
                <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-foreground-muted)', lineHeight: 'var(--leading-relaxed)' }}>
                  Perluas jangkauan distribusi produk Anda ke jaringan UMKM yang luas di seluruh Indonesia.
                </p>
              </div>
              <ArrowRight size={18} color="var(--color-foreground-subtle)" style={{ marginTop: 4, flexShrink: 0 }} />
            </div>
          </div>
        </div>

        {/* Banner */}
        <div style={{
          borderRadius: 'var(--radius-xl)',
          overflow: 'hidden',
          position: 'relative',
          height: 140,
          backgroundImage: `
            repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 2px, transparent 2px, transparent 8px),
            radial-gradient(circle at 100% 0%, rgba(255,255,255,0.06) 0%, transparent 40%),
            linear-gradient(135deg, rgba(0,109,68,1) 0%, rgba(0,43,27,1) 100%)
          `,
          marginBottom: 'var(--space-5)',
          display: 'flex', alignItems: 'flex-end', padding: 'var(--space-4)'
        }}>
          <p style={{ color: 'rgba(255,255,255,0.92)', fontSize: 'var(--font-size-sm)', lineHeight: 'var(--leading-relaxed)' }}>
            "Menghubungkan produsen dan pengecer dalam satu ekosistem yang transparan."
          </p>
        </div>

        {/* Pagination dots */}
        <div style={{ display: 'flex', gap: 5, justifyContent: 'center', marginBottom: 'var(--space-5)' }}>
          <div style={{ width: 20, height: 5, borderRadius: 3, backgroundColor: 'var(--color-primary)' }} />
          <div style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: 'var(--color-border-strong)' }} />
          <div style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: 'var(--color-border-strong)' }} />
        </div>

        <p style={{ textAlign: 'center', fontSize: 'var(--font-size-sm)', color: 'var(--color-foreground-muted)', marginBottom: 'var(--space-4)' }}>
          Sudah punya akun?{' '}
          <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-semibold)', cursor: 'pointer' }} onClick={() => navigate('login')}>
            Masuk di sini
          </span>
        </p>
      </div>
    </div>
  );
}
