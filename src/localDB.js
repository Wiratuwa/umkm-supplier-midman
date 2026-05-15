/**
 * localDB — localStorage fallback untuk saat Electron tidak tersedia.
 * Struktur: { requests: [], messages: {}, savedRequests: [] }
 */

const KEY = 'umkm_db';

function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}');
  } catch {
    return {};
  }
}

function write(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

function getAll() {
  const d = read();
  return {
    requests:      d.requests      || [],
    messages:      d.messages      || {},
    savedRequests: d.savedRequests || [],
  };
}

// ─── Requests ─────────────────────────────────────────────────────────────────

export function ldb_getRequests() {
  return [...getAll().requests].reverse();
}

export function ldb_addRequest(reqData) {
  const db = getAll();
  const newReq = {
    ...reqData,
    _id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  db.requests.push(newReq);
  write(db);
  return newReq;
}

export function ldb_updateRequestStatus(requestId, status) {
  const db = getAll();
  const req = db.requests.find(r => r._id === requestId);
  if (req) {
    req.status = status;
    req.badgeClass = status === 'SELESAI' ? 'badge-success' : req.badgeClass;
    write(db);
  }
  return req || null;
}

// ─── Messages ─────────────────────────────────────────────────────────────────

export function ldb_getMessages(requestId) {
  return getAll().messages[requestId] || [];
}

export function ldb_sendMessage({ requestId, message }) {
  const db = getAll();
  if (!db.messages[requestId]) db.messages[requestId] = [];
  const newMsg = {
    _id: Date.now().toString(),
    sender:     message.sender,
    senderName: message.senderName,
    text:       message.text,
    time:       new Date().toISOString(),
  };
  db.messages[requestId].push(newMsg);
  write(db);
  return newMsg;
}

// ─── Saved Requests ───────────────────────────────────────────────────────────

export function ldb_getSavedRequests() {
  return getAll().savedRequests;
}

export function ldb_saveRequest(requestId) {
  const db = getAll();
  if (!db.savedRequests.includes(requestId)) {
    db.savedRequests.push(requestId);
    write(db);
  }
  return db.savedRequests;
}

export function ldb_unsaveRequest(requestId) {
  const db = getAll();
  db.savedRequests = db.savedRequests.filter(id => id !== requestId);
  write(db);
  return db.savedRequests;
}
