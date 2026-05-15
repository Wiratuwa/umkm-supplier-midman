import { useState, useEffect, useRef } from 'react';
import Header from '../components/Header';
import {
  MapPin, Clock, Package, Utensils, ShoppingBag, Box,
  Send, ChevronDown, MessageSquare, CheckCircle2, AlertCircle,
  Tag, Hash
} from 'lucide-react';
import {
  ldb_getMessages, ldb_sendMessage, ldb_updateRequestStatus
} from '../localDB';

// ─── Constants ────────────────────────────────────────────────────────────────

const ICON_MAP = {
  Package:     Package,
  Utensils:    Utensils,
  ShoppingBag: ShoppingBag,
  Box:         Box,
};

const CATEGORY_LABEL = {
  Package:     'Sembako',
  Utensils:    'Sayur / Bahan Makanan',
  ShoppingBag: 'Daging / Protein',
  Box:         'Kemasan',
};

const TEMPLATE_MESSAGES = [
  'Terima kasih atas penawarannya!',
  'Kami tertarik, bisa kirim sampel dulu?',
  'Berapa harga per satuan?',
  'Kapan bisa dikirim ke lokasi kami?',
  'Apakah ada diskon untuk pembelian banyak?',
];

function formatTime(iso) {
  try {
    const d = new Date(iso);
    const now = new Date();
    const isToday = d.toDateString() === now.toDateString();
    if (isToday) return d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) + ' · ' +
           d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  } catch { return ''; }
}

// Unified API
const api = {
  getMessages:       (id)     => window.electronAPI ? window.electronAPI.getMessages(id)           : Promise.resolve(ldb_getMessages(id)),
  sendMessage:       (p)      => window.electronAPI ? window.electronAPI.sendMessage(p)             : Promise.resolve(ldb_sendMessage(p)),
  updateStatus:      (p)      => window.electronAPI ? window.electronAPI.updateRequestStatus(p)    : Promise.resolve(ldb_updateRequestStatus(p.requestId, p.status)),
};

// ─── Confirm Dialog ───────────────────────────────────────────────────────────

function ConfirmDialog({ onConfirm, onCancel }) {
  return (
    <div className="chat-overlay-backdrop" onClick={onCancel}>
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: '88%', maxWidth: 340,
          background: 'var(--color-surface)',
          borderRadius: 'var(--radius-2xl)',
          padding: 'var(--space-6)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.25)',
          textAlign: 'center',
          animation: 'slide-up 0.25s var(--ease-out)',
        }}
      >
        <div style={{
          width: 52, height: 52,
          background: 'var(--color-success-bg)',
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto var(--space-4)',
        }}>
          <CheckCircle2 size={26} color="var(--color-success)" />
        </div>
        <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-bold)', marginBottom: 'var(--space-2)' }}>
          Selesaikan Request?
        </h3>
        <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-foreground-muted)', marginBottom: 'var(--space-5)', lineHeight: 'var(--leading-relaxed)' }}>
          Request ini akan ditandai sebagai <strong>SELESAI</strong> dan tidak dapat diubah kembali.
        </p>
        <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
          <button
            className="btn btn-outline"
            style={{ flex: 1 }}
            onClick={onCancel}
          >
            Batal
          </button>
          <button
            className="btn btn-primary"
            style={{ flex: 1, background: 'var(--color-success)', borderColor: 'var(--color-success)' }}
            onClick={onConfirm}
          >
            Ya, Selesai
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────

export default function RequestDetailScreen({ navigate, req, fetchRequests }) {
  const [messages, setMessages]         = useState([]);
  const [inputText, setInputText]       = useState('');
  const [loading, setLoading]           = useState(true);
  const [sending, setSending]           = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [showConfirm, setShowConfirm]   = useState(false);
  const [completing, setCompleting]     = useState(false);
  const [isSelesai, setIsSelesai]       = useState(req?.status === 'SELESAI');
  const bottomRef = useRef(null);

  const myRole    = 'umkm';
  const myName    = req?.storeName || 'Pemilik Toko';
  const IconComponent = ICON_MAP[req?.iconType] || Package;

  useEffect(() => {
    if (!req) return;
    loadMessages();
    const poll = setInterval(loadMessages, 3000);
    return () => clearInterval(poll);
  }, [req?._id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  async function loadMessages() {
    const msgs = await api.getMessages(req._id);
    setMessages(msgs);
    setLoading(false);
  }

  async function handleSend(text) {
    const msg = (text || inputText).trim();
    if (!msg || isSelesai) return;
    setSending(true);
    setShowTemplates(false);
    setInputText('');
    await api.sendMessage({
      requestId: req._id,
      message: { sender: myRole, senderName: myName, text: msg }
    });
    await loadMessages();
    setSending(false);
  }

  async function handleComplete() {
    setShowConfirm(false);
    setCompleting(true);
    await api.updateStatus({ requestId: req._id, status: 'SELESAI' });
    setIsSelesai(true);
    setCompleting(false);
    if (fetchRequests) await fetchRequests();
  }

  if (!req) {
    return (
      <div className="screen-container">
        <Header type="secondary" title="Detail Request" onBack={() => navigate('umkm-forum')} />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 12, color: 'var(--color-foreground-muted)' }}>
          <AlertCircle size={36} style={{ opacity: 0.3 }} />
          <p>Request tidak ditemukan.</p>
        </div>
      </div>
    );
  }

  const hasMessages = messages.length > 0;
  const supplierCount = [...new Set(messages.filter(m => m.sender === 'supplier').map(m => m.senderName))].length;

  return (
    <div className="screen-container">
      <Header
        type="secondary"
        title="Detail Request"
        onBack={() => navigate('umkm-forum')}
      />

      <div className="scroll-content" style={{ display: 'flex', flexDirection: 'column' }}>

        {/* ── Request Info Card ─────────────────────────────────────────── */}
        <div style={{ padding: 'var(--space-4) var(--space-5) 0' }}>
          <div className="card" style={{ padding: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>

            {/* Header row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-3)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 'var(--radius-lg)',
                  background: req.urgent ? 'var(--color-primary-subtle)' : 'var(--color-warning-bg)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                }}>
                  <IconComponent size={20} color={req.urgent ? 'var(--color-primary)' : 'var(--color-warning)'} />
                </div>
                <div>
                  <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-foreground-muted)', marginBottom: 2 }}>
                    {req.storeName}
                  </p>
                  <h2 style={{ fontSize: 'var(--font-size-md)', fontWeight: 'var(--font-weight-bold)', letterSpacing: '-0.01em', lineHeight: 'var(--leading-tight)' }}>
                    {req.title}
                  </h2>
                </div>
              </div>
              <span className={`badge ${isSelesai ? 'badge-success' : (req.badgeClass || 'badge-warning')}`}>
                {isSelesai ? 'SELESAI' : req.status}
              </span>
            </div>

            {/* Meta chips */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>
              {req.qty && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'var(--color-secondary)', borderRadius: 'var(--radius-full)', padding: '4px 10px' }}>
                  <Hash size={11} color="var(--color-foreground-muted)" />
                  <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-foreground-muted)', fontWeight: 'var(--font-weight-medium)' }}>{req.qty}</span>
                </div>
              )}
              {req.location && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'var(--color-secondary)', borderRadius: 'var(--radius-full)', padding: '4px 10px' }}>
                  <MapPin size={11} color="var(--color-foreground-muted)" />
                  <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-foreground-muted)', fontWeight: 'var(--font-weight-medium)' }}>{req.location}</span>
                </div>
              )}
              {req.iconType && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'var(--color-secondary)', borderRadius: 'var(--radius-full)', padding: '4px 10px' }}>
                  <Tag size={11} color="var(--color-foreground-muted)" />
                  <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-foreground-muted)', fontWeight: 'var(--font-weight-medium)' }}>{CATEGORY_LABEL[req.iconType] || req.iconType}</span>
                </div>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'var(--color-secondary)', borderRadius: 'var(--radius-full)', padding: '4px 10px' }}>
                <Clock size={11} color="var(--color-foreground-muted)" />
                <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-foreground-muted)', fontWeight: 'var(--font-weight-medium)' }}>{req.time}</span>
              </div>
            </div>

            {/* Responders summary */}
            {hasMessages && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 10px', background: 'var(--color-primary-subtle)', borderRadius: 'var(--radius-md)', marginBottom: 'var(--space-3)' }}>
                <MessageSquare size={13} color="var(--color-primary)" />
                <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-primary)', fontWeight: 'var(--font-weight-semibold)' }}>
                  {supplierCount > 0 ? `${supplierCount} supplier merespons` : 'Ada pesan masuk'}
                </span>
              </div>
            )}

            {/* Selesaikan button */}
            {!isSelesai && (
              <button
                className="btn btn-primary"
                style={{ background: 'var(--color-success)', height: 40, fontSize: 'var(--font-size-sm)', gap: 6 }}
                onClick={() => setShowConfirm(true)}
                disabled={completing}
              >
                <CheckCircle2 size={15} />
                {completing ? 'Menyelesaikan...' : 'Selesaikan Request'}
              </button>
            )}

            {isSelesai && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', background: 'var(--color-success-bg)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-success-muted)' }}>
                <CheckCircle2 size={16} color="var(--color-success)" />
                <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-success)', fontWeight: 'var(--font-weight-semibold)' }}>
                  Request ini telah diselesaikan
                </span>
              </div>
            )}
          </div>

          {/* Chat section title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 'var(--space-3)' }}>
            <MessageSquare size={15} color="var(--color-foreground-muted)" />
            <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-foreground-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Obrolan dengan Supplier
            </span>
          </div>
        </div>

        {/* ── Chat Messages ─────────────────────────────────────────────── */}
        <div className="chat-messages" style={{ flex: 1, minHeight: 0, padding: '0 var(--space-5) var(--space-4)' }}>
          {loading && (
            <div style={{ textAlign: 'center', padding: 'var(--space-4)', color: 'var(--color-foreground-muted)', fontSize: 'var(--font-size-sm)' }}>
              Memuat pesan...
            </div>
          )}
          {!loading && messages.length === 0 && (
            <div style={{ textAlign: 'center', padding: 'var(--space-8)', color: 'var(--color-foreground-muted)' }}>
              <MessageSquare size={36} style={{ opacity: 0.2, marginBottom: 10 }} />
              <p style={{ fontSize: 'var(--font-size-sm)', lineHeight: 'var(--leading-relaxed)' }}>
                Belum ada pesan.<br />Supplier akan merespons di sini setelah melihat request Anda.
              </p>
            </div>
          )}
          {messages.map((msg) => {
            const isMe = msg.sender === myRole;
            return (
              <div key={msg._id} className={`chat-bubble-row ${isMe ? 'me' : 'other'}`}>
                {!isMe && (
                  <div className="chat-sender-name">{msg.senderName}</div>
                )}
                <div className={`chat-bubble ${isMe ? 'bubble-me' : 'bubble-other'}`}>
                  {msg.text}
                </div>
                <div className="chat-time">{formatTime(msg.time)}</div>
              </div>
            );
          })}
          <div ref={bottomRef} />
        </div>

        {/* ── Template Messages ─────────────────────────────────────────── */}
        {showTemplates && !isSelesai && (
          <div className="template-panel">
            <div className="template-panel-title">Pesan Cepat</div>
            {TEMPLATE_MESSAGES.map((t, i) => (
              <button key={i} className="template-chip" onClick={() => handleSend(t)}>
                {t}
              </button>
            ))}
          </div>
        )}

        {/* ── Input Bar ─────────────────────────────────────────────────── */}
        {isSelesai ? (
          <div style={{ padding: 'var(--space-3) var(--space-5)', borderTop: '1px solid var(--color-border)', background: 'var(--color-background)', flexShrink: 0 }}>
            <p style={{ textAlign: 'center', fontSize: 'var(--font-size-xs)', color: 'var(--color-foreground-muted)', padding: 'var(--space-2) 0' }}>
              Request telah diselesaikan — obrolan ditutup
            </p>
          </div>
        ) : (
          <div className="chat-input-bar">
            <button
              className="chat-template-btn"
              onClick={() => setShowTemplates(v => !v)}
              title="Template pesan"
            >
              <ChevronDown size={16} style={{ transform: showTemplates ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }} />
            </button>
            <input
              className="chat-input"
              placeholder="Balas supplier..."
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
              disabled={sending}
            />
            <button
              className="chat-send-btn"
              onClick={() => handleSend()}
              disabled={sending || !inputText.trim()}
            >
              <Send size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Confirm Dialog */}
      {showConfirm && (
        <ConfirmDialog
          onConfirm={handleComplete}
          onCancel={() => setShowConfirm(false)}
        />
      )}
    </div>
  );
}
