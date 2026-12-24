// Star PDF by StarTer: jendela desktop untuk app/index.html
const { app, BrowserWindow, Menu, session } = require('electron');
const path = require('path');

// Folder 3D tetap tampil di laptop tanpa GPU yang didukung (halamannya lokal, tidak memuat konten luar)
app.commandLine.appendSwitch('enable-unsafe-swiftshader');

if (!app.requestSingleInstanceLock()) app.quit();
let win;

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  // Aplikasi sepenuhnya offline: semua koneksi keluar ditolak
  session.defaultSession.webRequest.onBeforeRequest((d, cb) => cb({ cancel: /^(https?|wss?|ftp):/i.test(d.url) }));
  session.defaultSession.setPermissionRequestHandler((_, __, cb) => cb(false));
  win = new BrowserWindow({
    width: 1280, height: 840, minWidth: 420, minHeight: 560,
    title: 'Star PDF', backgroundColor: '#f8f9fb', show: false,
    icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false, spellcheck: false }
  });
  win.once('ready-to-show', () => win.show());
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', e => e.preventDefault());
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
});
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.on('window-all-closed', () => app.quit());
