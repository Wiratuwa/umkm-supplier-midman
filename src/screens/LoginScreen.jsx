import { useState } from 'react';
import { Eye, EyeOff, Smartphone } from 'lucide-react';

export default function LoginScreen({ navigate }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'user' && password === '123') {
      navigate('role');
    } else {
      setError('Email atau password salah. Coba: user / 123');
    }
  };

  return (
    <div className="screen-container surface" style={{ height: '100vh', overflowY: 'auto' }}>
      <div style={{ padding: 'var(--space-8) var(--page-padding-x)', display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>

        {/* Brand mark */}
        <div style={{ marginBottom: 'var(--space-10)', marginTop: 'var(--space-6)' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 14px',
            borderRadius: 'var(--radius-lg)',
            border: '1.5px solid var(--color-border)',
            background: 'var(--color-surface)'
          }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Smartphone size={16} color="white" strokeWidth={2.5} />
            </div>
            <span style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-extrabold)', color: 'var(--color-primary)', letterSpacing: '-0.02em' }}>
              Suplai<span style={{ color: 'var(--color-foreground)' }}>.com</span>
            </span>
          </div>
        </div>

        {/* Heading */}
        <div style={{ marginBottom: 'var(--space-8)' }}>
          <h1 style={{ fontSize: 'var(--font-size-3xl)', marginBottom: 'var(--space-2)', letterSpacing: '-0.02em' }}>
            Selamat datang<br />kembali 👋
          </h1>
          <p style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-foreground-muted)', lineHeight: 'var(--leading-relaxed)' }}>
            Masuk ke akun Anda untuk melanjutkan kelola rantai pasok.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label">Email atau Nomor HP</label>
            <div className="input-icon-wrap">
              <input
                type="text"
                className="input"
                placeholder="nama@perusahaan.com"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(''); }}
              />
            </div>
          </div>

          <div className="form-group">
            <div className="form-label-row">
              <label className="form-label">Kata Sandi</label>
              <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-primary)', fontWeight: 'var(--font-weight-semibold)', cursor: 'pointer' }}>
                Lupa Sandi?
              </span>
            </div>
            <div className="input-icon-wrap">
              <input
                type={showPassword ? "text" : "password"}
                className="input"
                style={{ paddingRight: 'var(--space-10)' }}
                placeholder="••••••••"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(''); }}
              />
              <div className="input-icon-right" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </div>
            </div>
          </div>

          {error && (
            <div style={{
              padding: '10px 14px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--color-danger-bg)',
              border: '1px solid var(--color-danger-muted)',
              fontSize: 'var(--font-size-sm)',
              color: 'var(--color-danger)',
              marginBottom: 'var(--space-4)'
            }}>
              {error}
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-5)' }}>
            <input type="checkbox" id="remember" style={{ accentColor: 'var(--color-primary)', width: 15, height: 15 }} />
            <label htmlFor="remember" style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-foreground-muted)' }}>
              Ingat saya di perangkat ini
            </label>
          </div>

          <button type="submit" className="btn btn-primary btn-lg" style={{ marginBottom: 'var(--space-4)' }}>
            Masuk ke Akun
          </button>
        </form>

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
          <div className="divider" style={{ flex: 1, margin: 0 }} />
          <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-foreground-subtle)', whiteSpace: 'nowrap' }}>atau lanjutkan dengan</span>
          <div className="divider" style={{ flex: 1, margin: 0 }} />
        </div>

        <button type="button" className="btn btn-outline" style={{ gap: 'var(--space-3)', marginBottom: 'auto' }}>
          <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" style={{ width: 18, height: 18 }} />
          Lanjutkan dengan Google
        </button>

        {/* Footer */}
        <p style={{ textAlign: 'center', fontSize: 'var(--font-size-sm)', color: 'var(--color-foreground-muted)', marginTop: 'var(--space-8)', marginBottom: 'var(--space-5)' }}>
          Belum punya akun?{' '}
          <span style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-weight-semibold)', cursor: 'pointer' }}>
            Daftar Sekarang
          </span>
        </p>
        <div style={{ display: 'flex', gap: 'var(--space-5)', justifyContent: 'center', marginBottom: 'var(--space-4)' }}>
          {['Bantuan', 'Privasi', 'Syarat & Ketentuan'].map((t, i, a) => (
            <span key={t} style={{ display: 'flex', gap: 'var(--space-5)' }}>
              <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-foreground-subtle)', cursor: 'pointer' }}>{t}</span>
              {i < a.length - 1 && <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-border-strong)' }}>·</span>}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
