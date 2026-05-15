import { useState } from 'react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import {
  Star, ShieldCheck, User, MapPin, CreditCard, Lock, HelpCircle,
  ChevronRight, LogOut, Package, TrendingUp, Truck, BarChart2, ArrowLeft,
  Bell, Globe, Trash2, Phone, Mail, Eye, EyeOff, Save, MessageCircle,
  FileText, Shield, ChevronDown
} from 'lucide-react';

// ─── Setting Sub-Screens ──────────────────────────────────────────────────────

function SettingShell({ title, onBack, children }) {
  return (
    <div className="screen-container">
      <div style={{
        display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
        padding: '0 var(--page-padding-x)', height: 'var(--header-height)',
        backgroundColor: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)',
        position: 'sticky', top: 0, zIndex: 'var(--z-sticky)', flexShrink: 0
      }}>
        <button onClick={onBack} style={{
          width: 36, height: 36, borderRadius: 'var(--radius-md)',
          border: '1px solid var(--color-border)', background: 'transparent',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', color: 'var(--color-foreground)'
        }}>
          <ArrowLeft size={18} />
        </button>
        <span style={{ fontWeight: 'var(--font-weight-bold)', fontSize: 'var(--font-size-md)' }}>{title}</span>
      </div>
      <div className="scroll-content">
        <div className="page-pad" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          {children}
        </div>
      </div>
    </div>
  );
}

function FieldGroup({ label, children }) {
  return (
    <div>
      <p style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-foreground-subtle)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 'var(--space-2)' }}>{label}</p>
      <div className="card" style={{ padding: 0 }}>{children}</div>
    </div>
  );
}

function FieldRow({ icon: Icon, label, value, onPress, danger }) {
  return (
    <div className="list-item" onClick={onPress} style={{ cursor: onPress ? 'pointer' : 'default' }}>
      <div className="list-icon" style={{ background: danger ? 'var(--color-danger-bg)' : 'var(--color-secondary)' }}>
        <Icon size={17} color={danger ? 'var(--color-danger)' : 'var(--color-foreground-muted)'} />
      </div>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-medium)', color: danger ? 'var(--color-danger)' : 'var(--color-foreground)' }}>{label}</p>
        {value && <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-foreground-muted)', marginTop: 2 }}>{value}</p>}
      </div>
      {onPress && <ChevronRight size={16} color="var(--color-foreground-subtle)" />}
    </div>
  );
}

function InputField({ label, placeholder, type = 'text', defaultValue }) {
  const [show, setShow] = useState(false);
  const isPass = type === 'password';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
      <label style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>{label}</label>
      <div style={{ position: 'relative' }}>
        <input
          className="input"
          type={isPass && !show ? 'password' : 'text'}
          placeholder={placeholder}
          defaultValue={defaultValue}
          style={{ paddingRight: isPass ? 44 : undefined }}
        />
        {isPass && (
          <button onClick={() => setShow(v => !v)} style={{
            position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
            background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-foreground-muted)'
          }}>
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>
    </div>
  );
}

// Informasi Akun
function InformasiAkun({ onBack, userRole }) {
  return (
    <SettingShell title="Informasi Akun" onBack={onBack}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-4) 0' }}>
        <img src="https://i.pravatar.cc/150?img=11" className="avatar avatar-xl" style={{ border: '3px solid var(--color-primary-muted)' }} />
        <button className="btn btn-outline" style={{ width: 'auto', height: 34, fontSize: 'var(--font-size-xs)', padding: '0 16px' }}>Ganti Foto</button>
      </div>
      <InputField label="Nama Lengkap" defaultValue="Budi Santoso" placeholder="Nama Anda" />
      <InputField label={userRole === 'supplier' ? 'Nama Perusahaan / Toko' : 'Nama Toko UMKM'} defaultValue={userRole === 'supplier' ? 'Supplier Jaya' : 'Toko UMKM Budi'} placeholder="Nama toko" />
      <InputField label="Email" defaultValue="budi@email.com" placeholder="Email" />
      <InputField label="Nomor HP" defaultValue="+62 852-8310-9104" placeholder="Nomor HP" />
      <InputField label={userRole === 'supplier' ? 'Wilayah Pengiriman' : 'Lokasi Toko'} defaultValue="Jakarta Selatan" placeholder="Lokasi" />
      <button className="btn btn-primary" style={{ gap: 8 }}><Save size={15} /> Simpan Perubahan</button>
    </SettingShell>
  );
}

// Alamat Pengiriman
function AlamatPengiriman({ onBack }) {
  const addresses = [
    { label: 'Kantor Utama', address: 'Jl. Sudirman No. 12, Jakarta Selatan 12190', primary: true },
    { label: 'Gudang', address: 'Jl. Raya Bekasi Km. 22, Bekasi Timur 17148', primary: false },
  ];
  return (
    <SettingShell title="Alamat Pengiriman" onBack={onBack}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
        {addresses.map((a, i) => (
          <div key={i} className="card" style={{ padding: 'var(--space-4)', display: 'flex', gap: 'var(--space-3)', alignItems: 'flex-start' }}>
            <div className="list-icon" style={{ background: a.primary ? 'var(--color-primary-subtle)' : 'var(--color-secondary)', flexShrink: 0 }}>
              <MapPin size={17} color={a.primary ? 'var(--color-primary)' : 'var(--color-foreground-muted)'} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <p style={{ fontWeight: 'var(--font-weight-semibold)', fontSize: 'var(--font-size-base)' }}>{a.label}</p>
                {a.primary && <span className="badge badge-primary">Utama</span>}
              </div>
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-foreground-muted)', lineHeight: 'var(--leading-relaxed)' }}>{a.address}</p>
              <div style={{ display: 'flex', gap: 'var(--space-2)', marginTop: 'var(--space-3)' }}>
                <button className="btn btn-outline" style={{ height: 32, fontSize: 'var(--font-size-xs)', padding: '0 12px' }}>Edit</button>
                {!a.primary && <button className="btn btn-secondary" style={{ height: 32, fontSize: 'var(--font-size-xs)', padding: '0 12px' }}>Jadikan Utama</button>}
              </div>
            </div>
          </div>
        ))}
      </div>
      <button className="btn btn-outline" style={{ gap: 8 }}>+ Tambah Alamat Baru</button>
    </SettingShell>
  );
}

// Metode Pembayaran
function MetodePembayaran({ onBack }) {
  const methods = [
    { name: 'BCA **** 4821', type: 'Transfer Bank', primary: true },
    { name: 'GoPay', type: 'Dompet Digital', primary: false },
  ];
  return (
    <SettingShell title="Metode Pembayaran" onBack={onBack}>
      <FieldGroup label="Tersimpan">
        {methods.map((m, i) => (
          <div key={i} className="list-item">
            <div className="list-icon" style={{ background: m.primary ? 'var(--color-primary-subtle)' : 'var(--color-secondary)' }}>
              <CreditCard size={17} color={m.primary ? 'var(--color-primary)' : 'var(--color-foreground-muted)'} />
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 'var(--font-weight-semibold)', fontSize: 'var(--font-size-base)' }}>{m.name}</p>
              <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-foreground-muted)' }}>{m.type}</p>
            </div>
            {m.primary && <span className="badge badge-primary">Utama</span>}
          </div>
        ))}
      </FieldGroup>
      <button className="btn btn-outline" style={{ gap: 8 }}>+ Tambah Metode Baru</button>
      <FieldGroup label="Rekening Penerima">
        <FieldRow icon={CreditCard} label="BCA — a.n. Budi Santoso" value="No. Rek: 1234567890" onPress={() => {}} />
        <FieldRow icon={CreditCard} label="Tambah Rekening" onPress={() => {}} />
      </FieldGroup>
    </SettingShell>
  );
}

// Keamanan Akun
function KeamananAkun({ onBack }) {
  return (
    <SettingShell title="Keamanan Akun" onBack={onBack}>
      <FieldGroup label="Kata Sandi">
        <InputField label="Kata Sandi Lama" type="password" placeholder="••••••••" />
        <div style={{ padding: '0 var(--space-4) var(--space-4)' }}>
          <InputField label="Kata Sandi Baru" type="password" placeholder="Min. 8 karakter" />
        </div>
        <div style={{ padding: '0 var(--space-4) var(--space-4)' }}>
          <InputField label="Konfirmasi Kata Sandi" type="password" placeholder="Ulangi kata sandi" />
        </div>
      </FieldGroup>
      <button className="btn btn-primary" style={{ gap: 8 }}><Save size={15} /> Ubah Kata Sandi</button>
      <FieldGroup label="Keamanan Lanjutan">
        <FieldRow icon={Shield} label="Verifikasi 2 Langkah" value="Nonaktif" onPress={() => {}} />
        <FieldRow icon={Phone} label="Nomor HP Terverifikasi" value="+62 852-8310-xxxx" onPress={() => {}} />
        <FieldRow icon={Mail} label="Email Terverifikasi" value="budi@email.com" onPress={() => {}} />
      </FieldGroup>
      <FieldGroup label="Sesi Aktif">
        <FieldRow icon={Globe} label="Windows — Chrome" value="Jakarta · Aktif sekarang" />
      </FieldGroup>
      <FieldGroup label="Zona Bahaya">
        <FieldRow icon={Trash2} label="Hapus Akun" onPress={() => {}} danger />
      </FieldGroup>
    </SettingShell>
  );
}

// Pusat Bantuan
function PusatBantuan({ onBack }) {
  const faqs = [
    { q: 'Bagaimana cara membuat request barang?', a: 'Buka tab Forum → klik "Buat Request Baru" → isi form → kirim.' },
    { q: 'Bagaimana supplier melihat request saya?', a: 'Supplier melihat semua request di tab Forum Penawaran mereka secara real-time.' },
    { q: 'Apakah ada biaya platform?', a: 'Suplai.com gratis untuk UMKM. Supplier dikenakan komisi 2% per transaksi selesai.' },
    { q: 'Bagaimana cara menyelesaikan request?', a: 'Buka detail request, lalu tekan "Selesaikan Request" setelah kesepakatan tercapai.' },
  ];
  const [open, setOpen] = useState(null);
  return (
    <SettingShell title="Pusat Bantuan" onBack={onBack}>
      <FieldGroup label="Hubungi Kami">
        <FieldRow icon={MessageCircle} label="Live Chat" value="Respons dalam 5 menit" onPress={() => {}} />
        <FieldRow icon={Mail} label="Email Support" value="support@suplai.com" onPress={() => {}} />
        <FieldRow icon={Phone} label="Telepon" value="+62 21-5000-1234 (09.00–18.00)" onPress={() => {}} />
      </FieldGroup>
      <div>
        <p style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-foreground-subtle)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 'var(--space-2)' }}>FAQ</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
          {faqs.map((f, i) => (
            <div key={i} className="card" style={{ padding: 'var(--space-3) var(--space-4)', cursor: 'pointer' }} onClick={() => setOpen(open === i ? null : i)}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <p style={{ fontWeight: 'var(--font-weight-semibold)', fontSize: 'var(--font-size-sm)', flex: 1 }}>{f.q}</p>
                <ChevronDown size={15} color="var(--color-foreground-muted)" style={{ transform: open === i ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s', flexShrink: 0 }} />
              </div>
              {open === i && (
                <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-foreground-muted)', marginTop: 'var(--space-2)', lineHeight: 'var(--leading-relaxed)' }}>{f.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
      <FieldGroup label="Lainnya">
        <FieldRow icon={FileText} label="Syarat & Ketentuan" onPress={() => {}} />
        <FieldRow icon={Shield} label="Kebijakan Privasi" onPress={() => {}} />
        <FieldRow icon={Globe} label="Versi Aplikasi" value="v1.0.0" />
      </FieldGroup>
    </SettingShell>
  );
}

// ─── Main Profile Screen ──────────────────────────────────────────────────────

export default function UMKMProfileScreen({ navigate, userRole }) {
  const [activeSetting, setActiveSetting] = useState(null);

  const isSupplier = userRole === 'supplier';

  const settings = [
    { key: 'info',     icon: User,        label: 'Informasi Akun' },
    { key: 'alamat',   icon: MapPin,       label: 'Alamat Pengiriman' },
    { key: 'bayar',    icon: CreditCard,   label: 'Metode Pembayaran' },
    { key: 'keamanan', icon: Lock,         label: 'Keamanan Akun' },
    { key: 'bantuan',  icon: HelpCircle,   label: 'Pusat Bantuan' },
  ];

  // Render active sub-screen
  if (activeSetting === 'info')     return <InformasiAkun     onBack={() => setActiveSetting(null)} userRole={userRole} />;
  if (activeSetting === 'alamat')   return <AlamatPengiriman  onBack={() => setActiveSetting(null)} />;
  if (activeSetting === 'bayar')    return <MetodePembayaran  onBack={() => setActiveSetting(null)} />;
  if (activeSetting === 'keamanan') return <KeamananAkun      onBack={() => setActiveSetting(null)} />;
  if (activeSetting === 'bantuan')  return <PusatBantuan      onBack={() => setActiveSetting(null)} />;

  return (
    <div className="screen-container">
      <Header />
      <div className="scroll-content">

        {/* Profile Header */}
        <div style={{
          background: 'linear-gradient(160deg, var(--color-primary-subtle) 0%, var(--color-surface) 60%)',
          padding: 'var(--space-6) var(--page-padding-x) var(--space-5)',
          borderBottom: '1px solid var(--color-border)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
            <div style={{ position: 'relative' }}>
              <img
                src={isSupplier ? 'https://i.pravatar.cc/150?img=33' : 'https://i.pravatar.cc/150?img=11'}
                alt="Avatar" className="avatar avatar-xl"
                style={{ border: '3px solid var(--color-surface)', boxShadow: 'var(--shadow-md)' }}
              />
              <div style={{
                position: 'absolute', bottom: 2, right: 2,
                width: 18, height: 18, borderRadius: '50%',
                background: 'var(--color-success)', border: '2px solid var(--color-surface)'
              }} />
            </div>
            <div>
              <h1 style={{ fontSize: 'var(--font-size-xl)', letterSpacing: '-0.01em', marginBottom: 3 }}>
                {isSupplier ? 'Rudi Hermawan' : 'Budi Santoso'}
              </h1>
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-foreground-muted)', marginBottom: 8 }}>
                {isSupplier ? 'Supplier Terdaftar' : 'Pemilik UMKM'}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span className="badge badge-success"><ShieldCheck size={11} /> Platinum Member</span>
                <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-foreground-subtle)' }}>·</span>
                <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-foreground-muted)' }}>Sejak Jan 2022</span>
              </div>
            </div>
          </div>
        </div>

        <div className="page-pad">
          {/* Stats */}
          <div className="stat-grid" style={{ marginTop: 'var(--space-1)' }}>
            <div className="stat-card" style={{ background: 'var(--color-primary-subtle)', borderColor: 'var(--color-primary-muted)' }}>
              <p className="stat-label" style={{ color: 'var(--color-primary)' }}>
                {isSupplier ? 'Total Penawaran' : 'Total Pesanan'}
              </p>
              <p className="stat-value primary">{isSupplier ? '348' : '1,284'}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">
                {isSupplier ? 'Rating Supplier' : 'Rating UMKM'}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <p className="stat-value">{isSupplier ? '4.7' : '4.9'}</p>
                <Star size={18} fill="var(--color-warning)" color="var(--color-warning)" />
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)', marginBottom: 'var(--space-5)' }}>
            <button className="btn btn-secondary" style={{ height: 42, fontSize: 'var(--font-size-sm)' }}>
              {isSupplier ? <BarChart2 size={15} /> : <TrendingUp size={15} />}
              {isSupplier ? ' Performa' : ' Laporan'}
            </button>
            <button className="btn btn-outline" style={{ height: 42, fontSize: 'var(--font-size-sm)' }}
              onClick={() => navigate(isSupplier ? 'supplier-search' : 'umkm-forum')}>
              {isSupplier ? <Truck size={15} /> : <Package size={15} />}
              {isSupplier ? ' Penawaran' : ' Request'}
            </button>
          </div>

          {/* Transaction History */}
          <div className="section-header" style={{ marginBottom: 'var(--space-3)' }}>
            <span className="section-title">{isSupplier ? 'Penawaran Terbaru' : 'Riwayat Transaksi'}</span>
            <span className="section-action">Lihat Semua</span>
          </div>

          <div className="card" style={{ padding: 0, marginBottom: 'var(--space-5)' }}>
            {(isSupplier ? [
              { name: 'Penawaran: Beras 50kg', time: 'Hari ini', amount: 'Rp 4.500.000', status: 'MENUNGGU', badgeClass: 'badge-warning' },
              { name: 'Penawaran: Minyak Goreng', time: '12 Okt 2023', amount: 'Rp 2.800.000', status: 'SELESAI', badgeClass: 'badge-success' },
            ] : [
              { name: 'Beras Medium 5kg', time: 'Hari ini', amount: 'Rp 1.200.000', status: 'DIPROSES', badgeClass: 'badge-warning' },
              { name: 'Minyak Goreng Sawit', time: '12 Okt 2023', amount: 'Rp 2.500.000', status: 'SELESAI', badgeClass: 'badge-success' },
            ]).map((tx, i, a) => (
              <div key={i} className="list-item" style={{ borderBottom: i < a.length - 1 ? '1px solid var(--color-border)' : 'none' }}>
                <div className="list-icon" style={{ background: 'var(--color-primary-subtle)' }}>
                  <Package size={18} color="var(--color-primary)" />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-semibold)', marginBottom: 3 }}>{tx.name}</p>
                  <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-foreground-muted)' }}>{tx.time}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-bold)', marginBottom: 4 }}>{tx.amount}</p>
                  <span className={`badge ${tx.badgeClass}`}>{tx.status}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Settings */}
          <p style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-foreground-subtle)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 'var(--space-3)' }}>
            Pengaturan Akun
          </p>
          <div className="card" style={{ padding: 0, marginBottom: 'var(--space-4)' }}>
            {settings.map((item) => (
              <div key={item.key} className="list-item" onClick={() => setActiveSetting(item.key)} style={{ cursor: 'pointer' }}>
                <div className="list-icon">
                  <item.icon size={17} color="var(--color-foreground-muted)" />
                </div>
                <span style={{ flex: 1, fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-medium)' }}>{item.label}</span>
                <ChevronRight size={16} color="var(--color-foreground-subtle)" />
              </div>
            ))}
          </div>

          <button className="btn btn-danger" onClick={() => navigate('login')} style={{ marginBottom: 'var(--space-5)' }}>
            <LogOut size={16} /> Keluar dari Akun
          </button>
        </div>
      </div>
      <BottomNav activeTab="profil" navigate={navigate} role={userRole} />
    </div>
  );
}
