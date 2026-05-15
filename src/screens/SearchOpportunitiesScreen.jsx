import { useState, useEffect, useRef } from 'react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import {
  Search, MapPin, Clock, Bookmark, BookmarkCheck,
  Utensils, ShoppingBag, Package, Box,
  Send, X, ChevronDown, MessageSquare, Trash2
} from 'lucide-react';
import {
  ldb_getMessages, ldb_sendMessage,
  ldb_getSavedRequests, ldb_saveRequest, ldb_unsaveRequest
} from '../localDB';

// Unified API — Electron first, localStorage fallback
const api = {
  getMessages:      (id)     => window.electronAPI ? window.electronAPI.getMessages(id)      : Promise.resolve(ldb_getMessages(id)),
  sendMessage:      (payload)=> window.electronAPI ? window.electronAPI.sendMessage(payload)  : Promise.resolve(ldb_sendMessage(payload)),
  getSavedRequests: ()       => window.electronAPI ? window.electronAPI.getSavedRequests()    : Promise.resolve(ldb_getSavedRequests()),
  saveRequest:      (id)     => window.electronAPI ? window.electronAPI.saveRequest(id)       : Promise.resolve(ldb_saveRequest(id)),
  unsaveRequest:    (id)     => window.electronAPI ? window.electronAPI.unsaveRequest(id)     : Promise.resolve(ldb_unsaveRequest(id)),
};

// ─── Constants ────────────────────────────────────────────────────────────────

const ICON_MAP = {
  Package:     Package,
  Utensils:    Utensils,
  ShoppingBag: ShoppingBag,
  Box:         Box,
};

const CATEGORIES = [
  { label: 'Semua Kategori', value: 'all' },
  { label: 'Sembako',        value: 'Package' },
  { label: 'Sayur',          value: 'Utensils' },
  { label: 'Daging',         value: 'ShoppingBag' },
  { label: 'Kemasan',        value: 'Box' },
];

const TEMPLATE_MESSAGES = [
  'Baik, kami segera tinjau penawaran Anda!',
  'Stok tersedia, berapa harga yang ditawarkan?',
  'Kami bisa kirim besok, apakah sesuai?',
  'Mohon detail lebih lanjut mengenai spesifikasi barang.',
  'Terima kasih sudah menghubungi kami!',
];

function formatTime(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  } catch { return ''; }
}

// ─── Sub-component: Chat Overlay ──────────────────────────────────────────────

function ChatOverlay({ req, userRole, onClose }) {
  const [messages, setMessages]     = useState([]);
  const [inputText, setInputText]   = useState('');
  const [loading, setLoading]       = useState(true);
  const [sending, setSending]       = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const bottomRef = useRef(null);

  // Sender identity
  const myRole    = userRole || 'supplier';
  const myName    = myRole === 'supplier' ? 'Budi Santoso (Supplier)' : req.storeName;

  useEffect(() => {
    loadMessages();
    // Poll for new messages every 3 seconds (simulates real-time)
    const poll = setInterval(loadMessages, 3000);
    return () => clearInterval(poll);
  }, [req._id]);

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
    if (!msg) return;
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

  const IconComponent = ICON_MAP[req.iconType] || Package;

  return (
    <div className="chat-overlay-backdrop" onClick={onClose}>
      <div className="chat-overlay" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="chat-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', minWidth: 0 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 'var(--radius-md)',
              background: req.urgent ? 'var(--color-primary-subtle)' : 'var(--color-secondary)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }}>
              <IconComponent size={16} color={req.urgent ? 'var(--color-primary)' : 'var(--color-foreground-muted)'} />
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-bold)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {req.storeName}
              </div>
              <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-foreground-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {req.title}
              </div>
            </div>
          </div>
          <button className="chat-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Messages */}
        <div className="chat-messages">
          {loading && (
            <div style={{ textAlign: 'center', padding: 'var(--space-4)', color: 'var(--color-foreground-muted)', fontSize: 'var(--font-size-sm)' }}>
              Memuat pesan...
            </div>
          )}
          {!loading && messages.length === 0 && (
            <div style={{ textAlign: 'center', padding: 'var(--space-6)', color: 'var(--color-foreground-muted)' }}>
              <MessageSquare size={32} style={{ opacity: 0.3, marginBottom: 8 }} />
              <p style={{ fontSize: 'var(--font-size-sm)' }}>Belum ada pesan.<br />Kirim penawaran pertamamu!</p>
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

        {/* Template Messages */}
        {showTemplates && (
          <div className="template-panel">
            <div className="template-panel-title">Pesan Cepat</div>
            {TEMPLATE_MESSAGES.map((t, i) => (
              <button key={i} className="template-chip" onClick={() => handleSend(t)}>
                {t}
              </button>
            ))}
          </div>
        )}

        {/* Input Bar */}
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
            placeholder="Tulis pesan..."
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
          />
          <button
            className="chat-send-btn"
            onClick={() => handleSend()}
            disabled={sending || !inputText.trim()}
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Sub-component: Saved Panel ───────────────────────────────────────────────

function SavedPanel({ savedIds, allRequests, onClose, onUnsave, onOpenChat }) {
  const savedRequests = allRequests.filter(r => savedIds.includes(r._id));

  return (
    <div className="saved-panel-backdrop" onClick={onClose}>
      <div className="saved-panel" onClick={e => e.stopPropagation()}>
        <div className="saved-panel-header">
          <span style={{ fontWeight: 'var(--font-weight-bold)', fontSize: 'var(--font-size-md)' }}>
            Request Tersimpan
          </span>
          <button className="chat-close-btn" onClick={onClose}><X size={18} /></button>
        </div>
        {savedRequests.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 'var(--space-8)', color: 'var(--color-foreground-muted)' }}>
            <Bookmark size={32} style={{ opacity: 0.3, marginBottom: 8 }} />
            <p style={{ fontSize: 'var(--font-size-sm)' }}>Belum ada request yang disimpan.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', padding: 'var(--space-4)' }}>
            {savedRequests.map(req => {
              const IconComponent = ICON_MAP[req.iconType] || Package;
              return (
                <div key={req._id} className="saved-item">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', flex: 1, minWidth: 0 }}>
                    <div style={{
                      width: 32, height: 32, borderRadius: 'var(--radius-md)',
                      background: 'var(--color-primary-subtle)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                    }}>
                      <IconComponent size={14} color="var(--color-primary)" />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-semibold)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {req.title}
                      </div>
                      <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-foreground-muted)' }}>
                        {req.storeName} · {req.location}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 'var(--space-2)', flexShrink: 0 }}>
                    <button
                      className="saved-item-action"
                      onClick={() => { onOpenChat(req); onClose(); }}
                      title="Buka Chat"
                    >
                      <MessageSquare size={14} />
                    </button>
                    <button
                      className="saved-item-action danger"
                      onClick={() => onUnsave(req._id)}
                      title="Hapus dari Tersimpan"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────

export default function SearchOpportunitiesScreen({ navigate, userRole, globalRequests = [], isLoadingRequests }) {
  const [searchQuery, setSearchQuery]   = useState('');
  const [activeChip, setActiveChip]     = useState('all');
  const [savedIds, setSavedIds]         = useState([]);
  const [animatingId, setAnimatingId]   = useState(null);  // for bookmark bounce
  const [toastReqId, setToastReqId]     = useState(null);  // for "Tersimpan" toast
  const [openChatReq, setOpenChatReq]   = useState(null);  // chat overlay
  const [showSaved, setShowSaved]       = useState(false);  // saved panel

  // Load saved IDs on mount
  useEffect(() => {
    api.getSavedRequests().then(ids => setSavedIds(ids || []));
  }, []);

  // ── Filter logic ─────────────────────────────────────────────────────────

  const filteredRequests = globalRequests.filter(req => {
    const q = searchQuery.toLowerCase();
    const matchSearch = !q ||
      req.title?.toLowerCase().includes(q) ||
      req.storeName?.toLowerCase().includes(q);
    const matchCategory = activeChip === 'all' || req.iconType === activeChip;
    return matchSearch && matchCategory;
  });

  // ── Bookmark logic ───────────────────────────────────────────────────────

  async function handleToggleSave(reqId) {
    const isSaved = savedIds.includes(reqId);
    setAnimatingId(reqId);
    setTimeout(() => setAnimatingId(null), 600);

    if (!isSaved) {
      setToastReqId(reqId);
      setTimeout(() => setToastReqId(null), 2200);
      const updated = await api.saveRequest(reqId);
      setSavedIds(updated);
    } else {
      const updated = await api.unsaveRequest(reqId);
      setSavedIds(updated);
    }
  }

  async function handleUnsaveFromPanel(reqId) {
    const updated = await api.unsaveRequest(reqId);
    setSavedIds(updated);
  }

  // ─────────────────────────────────────────────────────────────────────────

  return (
    <div className="screen-container">
      <Header
        showNotification={true}
        avatarSrc="https://i.pravatar.cc/150?img=33"
        savedCount={savedIds.length}
        onBellClick={() => setShowSaved(true)}
      />

      <div className="scroll-content">
        <div className="page-pad">
          {/* Title */}
          <div style={{ marginBottom: 'var(--space-4)' }}>
            <h1 style={{ fontSize: 'var(--font-size-2xl)', letterSpacing: '-0.02em', marginBottom: 4 }}>
              Forum Penawaran
            </h1>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-foreground-muted)' }}>
              Temukan peluang pasokan baru dari UMKM terverifikasi
            </p>
          </div>

          {/* Search */}
          <div className="search-input-wrap">
            <Search
              size={16}
              color="var(--color-foreground-subtle)"
              style={{ position: 'absolute', left: 'var(--space-4)', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
            />
            <input
              type="text"
              className="input"
              placeholder="Cari kebutuhan UMKM..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Filter chips */}
          <div className="chip-scroll">
            {CATEGORIES.map(cat => (
              <div
                key={cat.value}
                className={`chip ${activeChip === cat.value ? 'active' : ''}`}
                onClick={() => setActiveChip(cat.value)}
              >
                {cat.label}
              </div>
            ))}
          </div>

          {/* Request Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', paddingBottom: 'var(--space-5)' }}>
            {isLoadingRequests && (
              <div style={{ textAlign: 'center', padding: 'var(--space-4)', color: 'var(--color-foreground-muted)' }}>Loading...</div>
            )}
            {!isLoadingRequests && filteredRequests.length === 0 && (
              <div style={{ textAlign: 'center', padding: 'var(--space-6)', color: 'var(--color-foreground-muted)' }}>
                <Search size={32} style={{ opacity: 0.25, marginBottom: 8 }} />
                <p style={{ fontSize: 'var(--font-size-sm)' }}>Tidak ada request ditemukan.</p>
              </div>
            )}

            {!isLoadingRequests && filteredRequests.map((req, i) => {
              const IconComponent = ICON_MAP[req.iconType] || Package;
              const isSaved = savedIds.includes(req._id);
              const isAnimating = animatingId === req._id;
              const showToast = toastReqId === req._id;

              return (
                <div key={req._id || i} className="card" style={{ padding: 'var(--space-4)', position: 'relative', overflow: 'visible' }}>

                  {/* Toast */}
                  {showToast && (
                    <div className="bookmark-toast">✓ Tersimpan</div>
                  )}

                  {/* Card header — store name + URGENT badge only */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                      <div style={{
                        width: 30, height: 30, borderRadius: 'var(--radius-md)',
                        background: req.urgent ? 'var(--color-primary-subtle)' : 'var(--color-secondary)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                      }}>
                        <IconComponent size={14} color={req.urgent ? 'var(--color-primary)' : 'var(--color-foreground-muted)'} />
                      </div>
                      <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)', color: 'var(--color-foreground-muted)' }}>
                        {req.storeName}
                      </span>
                    </div>
                    {req.urgent && <span className="badge badge-solid">URGENT</span>}
                  </div>

                  {/* Title */}
                  <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-bold)', marginBottom: 'var(--space-3)', letterSpacing: '-0.01em' }}>
                    {req.title}
                  </h3>

                  {/* Meta */}
                  <div style={{ display: 'flex', gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--color-foreground-subtle)' }}>
                      <MapPin size={13} />
                      <span style={{ fontSize: 'var(--font-size-xs)' }}>{req.location}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--color-foreground-subtle)' }}>
                      <Clock size={13} />
                      <span style={{ fontSize: 'var(--font-size-xs)' }}>{req.time}</span>
                    </div>
                  </div>

                  {/* Action Row: Kirim Penawaran + Bookmark */}
                  <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                    <button
                      className="btn btn-primary"
                      style={{ flex: 1, height: 40, fontSize: 'var(--font-size-sm)' }}
                      onClick={() => setOpenChatReq(req)}
                    >
                      <MessageSquare size={15} style={{ marginRight: 6 }} />
                      Kirim Penawaran
                    </button>

                    <button
                      className={`btn bookmark-btn ${isSaved ? 'bookmark-saved' : ''} ${isAnimating ? 'bookmark-animating' : ''}`}
                      style={{ width: 40, padding: 0, flexShrink: 0, height: 40 }}
                      onClick={() => handleToggleSave(req._id)}
                      title={isSaved ? 'Hapus dari Tersimpan' : 'Simpan'}
                    >
                      {isSaved
                        ? <BookmarkCheck size={16} />
                        : <Bookmark size={16} />
                      }
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <BottomNav activeTab="forum" navigate={navigate} role={userRole} />

      {/* Chat Overlay */}
      {openChatReq && (
        <ChatOverlay
          req={openChatReq}
          userRole={userRole}
          onClose={() => setOpenChatReq(null)}
        />
      )}

      {/* Saved Panel */}
      {showSaved && (
        <SavedPanel
          savedIds={savedIds}
          allRequests={globalRequests}
          onClose={() => setShowSaved(false)}
          onUnsave={handleUnsaveFromPanel}
          onOpenChat={req => setOpenChatReq(req)}
        />
      )}
    </div>
  );
}
