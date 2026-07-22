const { contextBridge, ipcRenderer } = require('electron');

// Expose only the small, safe API that the HTML page needs.
// The page never receives direct access to Electron or Node.js.
contextBridge.exposeInMainWorld('windowControls', {
  close: () => ipcRenderer.send('close-window'),

  // Ask the main Electron process to lock or unlock this window's position.
  togglePin: () => ipcRenderer.send('toggle-pin'),

  // Receive the resulting pin state and return a cleanup function for later use.
  onPinStatus: (callback) => {
    const listener = (_event, isPinned) => callback(isPinned);
    ipcRenderer.on('pin-status', listener);
    return () => ipcRenderer.removeListener('pin-status', listener);
  }
});