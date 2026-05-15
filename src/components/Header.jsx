import { Menu, Bell, Share2, ArrowLeft, Folder } from 'lucide-react';

export default function Header({
  type = 'main',
  title,
  onBack,
  showNotification = false,
  showShare = false,
  avatarSrc = "https://i.pravatar.cc/150?img=11",
  savedCount = 0,
  onBellClick = null,
}) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0 var(--page-padding-x)',
      height: 'var(--header-height)',
      backgroundColor: 'var(--color-surface)',
      borderBottom: '1px solid var(--color-border)',
      position: 'sticky',
      top: 0,
      zIndex: 'var(--z-sticky)',
      flexShrink: 0
    }}>
      {type === 'main' ? (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <button
              style={{
                width: 36, height: 36,
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)',
                background: 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', color: 'var(--color-foreground)'
              }}
            >
              <Menu size={18} strokeWidth={2} />
            </button>
            {window.electronAPI && (
              <button
                onClick={() => window.electronAPI.openProjectFolder()}
                style={{
                  width: 36, height: 36,
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)',
                  background: 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', color: 'var(--color-foreground)'
                }}
                title="Open Project Folder"
              >
                <Folder size={18} strokeWidth={2} />
              </button>
            )}
            <span style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-extrabold)', color: 'var(--color-primary)', letterSpacing: '-0.02em' }}>
              Suplai<span style={{ color: 'var(--color-foreground)' }}>.com</span>
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            {showNotification && (
              <button
                onClick={onBellClick}
                style={{
                  width: 36, height: 36,
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)',
                  background: 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', color: 'var(--color-foreground)',
                  position: 'relative',
                  transition: 'background var(--duration-fast)'
                }}
                title="Tersimpan"
              >
                <Bell size={18} strokeWidth={2} />
                {savedCount > 0 && (
                  <div style={{
                    position: 'absolute', top: 5, right: 5,
                    minWidth: 14, height: 14,
                    backgroundColor: 'var(--color-primary)',
                    borderRadius: '9999px',
                    border: '1.5px solid var(--color-surface)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '8px', fontWeight: 700,
                    color: '#fff',
                    padding: '0 2px',
                  }}>
                    {savedCount > 9 ? '9+' : savedCount}
                  </div>
                )}
              </button>
            )}
            <img src={avatarSrc} alt="Avatar" className="avatar avatar-sm" style={{ border: '2px solid var(--color-border)' }} />
          </div>
        </>
      ) : (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <button
              onClick={onBack}
              style={{
                width: 36, height: 36,
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)',
                background: 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', color: 'var(--color-foreground)'
              }}
            >
              <ArrowLeft size={18} strokeWidth={2} />
            </button>
            <span style={{ fontSize: 'var(--font-size-md)', fontWeight: 'var(--font-weight-bold)' }}>{title}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            {showShare && (
              <button style={{
                width: 36, height: 36,
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)',
                background: 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', color: 'var(--color-foreground)'
              }}>
                <Share2 size={18} strokeWidth={2} />
              </button>
            )}
            <img src={avatarSrc} alt="Avatar" className="avatar avatar-sm" style={{ border: '2px solid var(--color-border)' }} />
          </div>
        </>
      )}
    </div>
  );
}
