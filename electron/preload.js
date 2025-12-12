const { contextBridge, ipcRenderer } = require('electron');

/**
 * Exposes a safe API to the renderer process using Electron's contextBridge.
 * The renderer can call these methods without direct access to Node.js or ipcMain.
 */
contextBridge.exposeInMainWorld('electronAPI', {
  // Returns a list of installed Start menu apps
  getApps: () => ipcRenderer.invoke('system:getApps'),

  // Returns a list of local users
  getUsers: () => ipcRenderer.invoke('system:getUsers'),

  // Returns the currently logged-in user
  getCurrentUser: () => ipcRenderer.invoke('system:getCurrentUser')
});
