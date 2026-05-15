import { MessageSquare, Search, ClipboardList, User } from 'lucide-react';

export default function BottomNav({ activeTab, navigate, role }) {
  const umkmTabs = [
    { id: 'forum',   icon: MessageSquare, label: 'Forum',   screen: 'umkm-forum' },
    { id: 'cari',    icon: Search,        label: 'Cari',    screen: 'umkm-search' },
    { id: 'pesanan', icon: ClipboardList, label: 'Pesanan', screen: 'umkm-profile' },
    { id: 'profil',  icon: User,          label: 'Profil',  screen: 'umkm-profile' },
  ];

  const supplierTabs = [
    { id: 'forum',   icon: MessageSquare, label: 'Forum',  screen: 'supplier-search' },
    { id: 'cari',    icon: Search,        label: 'Cari',   screen: 'supplier-search-umkm' },
    { id: 'pesanan', icon: ClipboardList, label: 'Pesanan',screen: 'supplier-search' },
    { id: 'profil',  icon: User,          label: 'Profil', screen: 'umkm-profile' },
  ];

  const tabs = role === 'supplier' ? supplierTabs : umkmTabs;

  return (
    <div style={{
      position: 'sticky',
      bottom: 0,
      width: '100%',
      backgroundColor: 'var(--nav-bg)',
      borderTop: '1px solid var(--nav-border)',
      display: 'flex',
      justifyContent: 'space-around',
      paddingBottom: 'env(safe-area-inset-bottom, 8px)',
      paddingTop: '8px',
      zIndex: 'var(--z-sticky)',
      flexShrink: 0,
      height: 'var(--nav-height)',
      backdropFilter: 'blur(10px)',
      backgroundColor: 'rgba(255,255,255,0.95)'
    }}>
      {tabs.map(tab => {
        const isActive = activeTab === tab.id;
        const Icon = tab.icon;
        return (
          <div
            key={tab.id}
            onClick={() => navigate(tab.screen)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
              cursor: 'pointer',
              flex: 1,
              padding: '4px 0',
              position: 'relative',
              transition: 'color var(--duration-fast) var(--ease-in-out)',
              color: isActive ? 'var(--nav-item-active)' : 'var(--nav-item-color)'
            }}
          >
            {/* Active indicator dot */}
            {isActive && (
              <div style={{
                position: 'absolute',
                top: 0,
                width: 20,
                height: 3,
                borderRadius: '0 0 3px 3px',
                backgroundColor: 'var(--color-primary)'
              }} />
            )}
            <div style={{
              padding: '5px 12px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: isActive ? 'var(--color-primary-subtle)' : 'transparent',
              transition: 'background-color var(--duration-fast)'
            }}>
              <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span style={{
              fontSize: '10px',
              fontWeight: isActive ? 'var(--font-weight-bold)' : 'var(--font-weight-medium)',
              lineHeight: 1
            }}>
              {tab.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
