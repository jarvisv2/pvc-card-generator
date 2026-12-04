const { app, BrowserWindow, shell } = require('electron');

const APP_URL = 'https://https://pvccardmakerpro.jv7.workers.dev/';

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    title: 'PVC Card Generator',
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  win.loadURL(APP_URL);

  // Allow Google Cloud OAuth login popups inside the app
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://accounts.google.com') || url.startsWith(APP_URL)) {
      return {
        action: 'allow',
        overrideBrowserWindowOptions: {
          width: 500,
          height: 650,
          autoHideMenuBar: true
        }
      };
    }
    shell.openExternal(url);
    return { action: 'deny' };
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
