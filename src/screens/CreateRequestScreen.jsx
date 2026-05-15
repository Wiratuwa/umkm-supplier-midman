import { useState } from 'react';
import Header from '../components/Header';
import { Package, Utensils, ShoppingBag, Box } from 'lucide-react';

export default function CreateRequestScreen({ navigate, addRequest }) {
  const [formData, setFormData] = useState({
    storeName: 'Toko UMKM Anda',
    title: '',
    qty: '',
    location: '',
    urgent: false,
    iconType: 'Package',
    category: 'Sembako'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    // Sync category with iconType
    let extra = {};
    if (e.target.name === 'iconType') {
      const catMap = {
        'Package':     'Sembako',
        'Utensils':    'Sayur',
        'ShoppingBag': 'Daging',
        'Box':         'Kemasan',
      };
      extra.category = catMap[value] || 'Sembako';
    }
    setFormData({ ...formData, [e.target.name]: value, ...extra });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const reqData = {
      ...formData,
      status: 'MENUNGGU',
      badgeClass: formData.urgent ? 'badge-primary' : 'badge-warning',
      time: 'Baru saja'
    };

    const success = await addRequest(reqData);
    setIsSubmitting(false);

    if (success) {
      navigate('umkm-forum');
    } else {
      alert('Gagal membuat request. Silakan coba lagi.');
    }
  };

  return (
    <div className="screen-container">
      <Header type="secondary" title="Buat Request Baru" onBack={() => navigate('umkm-forum')} />
      <div className="scroll-content" style={{ padding: 'var(--space-4)' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            <label style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>Nama Toko</label>
            <input
              type="text"
              name="storeName"
              className="input"
              value={formData.storeName}
              onChange={handleChange}
              required
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            <label style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>Judul Request</label>
            <input
              type="text"
              name="title"
              className="input"
              placeholder="Contoh: Butuh 50kg Tepung Terigu"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            <label style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>Kuantitas</label>
            <input
              type="text"
              name="qty"
              className="input"
              placeholder="Contoh: 50 Karung"
              value={formData.qty}
              onChange={handleChange}
              required
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            <label style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>Lokasi</label>
            <input
              type="text"
              name="location"
              className="input"
              placeholder="Contoh: Jakarta Selatan"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            <label style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>Kategori</label>
            <select name="iconType" className="input" value={formData.iconType} onChange={handleChange}>
              <option value="Package">Sembako (Paket)</option>
              <option value="Utensils">Sayur / Bahan Makanan</option>
              <option value="ShoppingBag">Daging / Protein</option>
              <option value="Box">Kemasan / Packaging</option>
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginTop: 'var(--space-2)' }}>
            <input
              type="checkbox"
              name="urgent"
              id="urgent"
              checked={formData.urgent}
              onChange={handleChange}
              style={{ width: 18, height: 18 }}
            />
            <label htmlFor="urgent" style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>Tandai sebagai Urgent</label>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ marginTop: 'var(--space-4)' }}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Menyimpan...' : 'Kirim Request'}
          </button>
        </form>
      </div>
    </div>
  );
}
