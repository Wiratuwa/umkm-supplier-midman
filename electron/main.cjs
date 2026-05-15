const { app, BrowserWindow, ipcMain, shell } = require('electron');
const path = require('path');
const fs = require('fs');

// Local Database Setup
const dbPath = path.join(app.getPath('userData'), 'db.json');

// Initialize database if it doesn't exist
function initDb() {
  if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify({ requests: [], messages: {}, savedRequests: [] }), 'utf-8');
    return;
  }
  // Migrate: ensure messages and savedRequests keys exist
  const data = getLocalData();
  let dirty = false;
  if (!data.messages) { data.messages = {}; dirty = true; }
  if (!data.savedRequests) { data.savedRequests = []; dirty = true; }
  if (dirty) saveLocalData(data);
}

function getLocalData() {
  try {
    const raw = fs.readFileSync(dbPath, 'utf-8');
    return JSON.parse(raw);
  } catch (error) {
    console.error('Error reading local db:', error);
    return { requests: [], messages: {}, savedRequests: [] };
  }
}

function saveLocalData(data) {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing local db:', error);
  }
}

initDb();

const isDev = !app.isPackaged;

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    title: "UMKM Desktop",
    icon: path.join(__dirname, '../public/icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
    },
    backgroundColor: '#0f172a',
  });

  if (isDev) {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  mainWindow.setMenuBarVisibility(false);
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});

// IPC handler to open the project folder
ipcMain.on('open-project-folder', () => {
  shell.openPath(path.join(__dirname, '..'));
});

// ─── Requests ────────────────────────────────────────────────────────────────

ipcMain.handle('get-requests', () => {
  const data = getLocalData();
  return [...data.requests].reverse();
});

ipcMain.handle('add-request', (event, newRequest) => {
  const data = getLocalData();
  const requestWithId = {
    ...newRequest,
    _id: Date.now().toString(),
    createdAt: new Date().toISOString()
  };
  data.requests.push(requestWithId);
  saveLocalData(data);
  return requestWithId;
});

ipcMain.handle('update-request-status', (event, { requestId, status }) => {
  const data = getLocalData();
  const req = data.requests.find(r => r._id === requestId);
  if (req) {
    req.status = status;
    req.badgeClass = status === 'SELESAI' ? 'badge-success' : req.badgeClass;
    saveLocalData(data);
    return req;
  }
  return null;
});

// ─── Messages ─────────────────────────────────────────────────────────────────

// Get messages for a specific request
ipcMain.handle('get-messages', (event, requestId) => {
  const data = getLocalData();
  return data.messages[requestId] || [];
});

// Send a message in a request chat thread
ipcMain.handle('send-message', (event, { requestId, message }) => {
  const data = getLocalData();
  if (!data.messages[requestId]) {
    data.messages[requestId] = [];
  }
  const newMessage = {
    _id: Date.now().toString(),
    sender: message.sender,       // 'supplier' or 'umkm'
    senderName: message.senderName,
    text: message.text,
    time: new Date().toISOString()
  };
  data.messages[requestId].push(newMessage);
  saveLocalData(data);
  return newMessage;
});

// ─── Saved Requests ───────────────────────────────────────────────────────────

ipcMain.handle('get-saved-requests', () => {
  const data = getLocalData();
  return data.savedRequests || [];
});

ipcMain.handle('save-request', (event, requestId) => {
  const data = getLocalData();
  if (!data.savedRequests.includes(requestId)) {
    data.savedRequests.push(requestId);
    saveLocalData(data);
  }
  return data.savedRequests;
});

ipcMain.handle('unsave-request', (event, requestId) => {
  const data = getLocalData();
  data.savedRequests = data.savedRequests.filter(id => id !== requestId);
  saveLocalData(data);
  return data.savedRequests;
});
