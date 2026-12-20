const { app, BrowserWindow } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    autoHideMenuBar: true,
    title: 'JKBose Helper'
  });
  win.loadURL('https://jkbosehelperofficial.vercel.app');
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());