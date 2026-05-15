import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Import screens
import LoginScreen from './screens/LoginScreen';
import RoleSelectionScreen from './screens/RoleSelectionScreen';
import UMKMProfileScreen from './screens/UMKMProfileScreen';
import RequirementDetailsScreen from './screens/RequirementDetailsScreen';
import SearchSupplierScreen from './screens/SearchSupplierScreen';
import SearchOpportunitiesScreen from './screens/SearchOpportunitiesScreen';
import UMKMForumScreen from './screens/UMKMForumScreen';
import SupplierSearchUMKMScreen from './screens/SupplierSearchUMKMScreen';
import CreateRequestScreen from './screens/CreateRequestScreen';
import RequestDetailScreen from './screens/RequestDetailScreen';

// localStorage fallback (used when Electron is not available)
import { ldb_getRequests, ldb_addRequest } from './localDB';

// Unified API — tries Electron first, falls back to localStorage
const api = {
  getRequests: () =>
    window.electronAPI
      ? window.electronAPI.getRequests()
      : Promise.resolve(ldb_getRequests()),

  addRequest: (data) =>
    window.electronAPI
      ? window.electronAPI.addRequest(data)
      : Promise.resolve(ldb_addRequest(data)),
};

function App() {
  const [currentScreen, setCurrentScreen] = useState('login');
  const [userRole, setUserRole]           = useState(null);
  const [globalRequests, setGlobalRequests] = useState([]);
  const [isLoadingRequests, setIsLoadingRequests] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState(null); // for request-detail

  const fetchRequests = async () => {
    try {
      setIsLoadingRequests(true);
      const data = await api.getRequests();
      setGlobalRequests(data || []);
    } catch (err) {
      console.error('Error fetching requests:', err);
      setGlobalRequests([]);
    } finally {
      setIsLoadingRequests(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const addRequest = async (newReqData) => {
    try {
      const newReq = await api.addRequest(newReqData);
      if (newReq) {
        await fetchRequests();
        return true;
      }
      return false;
    } catch (err) {
      console.error('Error adding request:', err);
      return false;
    }
  };

  const navigate = (screen) => {
    setCurrentScreen(screen);
  };

  // Open a specific request detail from UMKM forum
  const openRequestDetail = (req) => {
    setSelectedRequest(req);
    setCurrentScreen('request-detail');
  };

  const pageTransition = {
    initial:    { opacity: 0, x: 20 },
    animate:    { opacity: 1, x: 0 },
    exit:       { opacity: 0, x: -20 },
    transition: { duration: 0.2 },
  };

  const renderScreen = () => {
    const commonProps = { navigate, userRole, globalRequests, addRequest, isLoadingRequests, fetchRequests };

    switch (currentScreen) {
      case 'login':
        return <LoginScreen {...commonProps} />;
      case 'role':
        return <RoleSelectionScreen {...commonProps} setUserRole={setUserRole} />;
      case 'umkm-profile':
        return <UMKMProfileScreen {...commonProps} />;
      case 'umkm-detail':
        return <RequirementDetailsScreen {...commonProps} />;
      case 'umkm-search':
        return <SearchSupplierScreen {...commonProps} />;
      case 'umkm-forum':
        return <UMKMForumScreen {...commonProps} onOpenRequest={openRequestDetail} />;
      case 'create-request':
        return <CreateRequestScreen {...commonProps} />;
      case 'request-detail':
        return (
          <RequestDetailScreen
            {...commonProps}
            req={selectedRequest}
          />
        );
      case 'supplier-search':
        return <SearchOpportunitiesScreen {...commonProps} />;
      case 'supplier-search-umkm':
        return <SupplierSearchUMKMScreen {...commonProps} />;
      default:
        return <LoginScreen {...commonProps} />;
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentScreen}
        initial={pageTransition.initial}
        animate={pageTransition.animate}
        exit={pageTransition.exit}
        transition={pageTransition.transition}
        style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}
      >
        {renderScreen()}
      </motion.div>
    </AnimatePresence>
  );
}

export default App;
