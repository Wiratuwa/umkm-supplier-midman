const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  openProjectFolder: () => ipcRenderer.send('open-project-folder'),

  // Requests
  getRequests: () => ipcRenderer.invoke('get-requests'),
  addRequest: (requestData) => ipcRenderer.invoke('add-request', requestData),
  updateRequestStatus: (payload) => ipcRenderer.invoke('update-request-status', payload),

  // Messaging
  getMessages: (requestId) => ipcRenderer.invoke('get-messages', requestId),
  sendMessage: (payload) => ipcRenderer.invoke('send-message', payload),

  // Saved Requests
  getSavedRequests: () => ipcRenderer.invoke('get-saved-requests'),
  saveRequest: (requestId) => ipcRenderer.invoke('save-request', requestId),
  unsaveRequest: (requestId) => ipcRenderer.invoke('unsave-request', requestId),
});
