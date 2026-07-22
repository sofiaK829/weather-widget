const { app, BrowserWindow, ipcMain} = require('electron');
const path = require('path');

function createWindow () {
  const win = new BrowserWindow({
    width: 440,  
    height: 540, 
    resizable: false,  
    frame: false,
    transparent: true, 
    alwaysOnTop: false,

    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  win.loadFile(path.join(__dirname, 'index.html'));
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

ipcMain.on('close-window', (event) => {
  BrowserWindow.fromWebContents(event.sender)?.close();
});

// Locks or unlocks the current window position when the pin button is clicked.
// `setMovable(false)` prevents dragging but does not change the widget's layer.
ipcMain.on('toggle-pin', (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (!win) return;

  const isPinned = !win.isMovable();
  const nextPinnedState = !isPinned;

  win.setMovable(!nextPinnedState);
  // Send the new state back to the renderer so it can update the pin button.
  event.reply('pin-status', nextPinnedState);
});

