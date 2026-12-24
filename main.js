// Star PDF by StarTer: jendela desktop untuk app/index.html
const { app, BrowserWindow, Menu, session, ipcMain, screen } = require('electron');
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
    title: 'Star PDF', titleBarStyle: 'hidden', backgroundColor: '#f8f9fb', show: false,
    icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, nodeIntegration: false, spellcheck: false }
  });
  win.once('ready-to-show', () => win.show());
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', e => e.preventDefault());
  barJendela();
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
});
// Bar kaca muncul saat kursor di tepi atas. Dipantau dari sini karena area geser jendela
// (-webkit-app-region: drag) di Windows tidak mengirim gerakan mouse ke halaman.
function barJendela() {
  const kirim = e => { if (!win.isDestroyed()) win.webContents.send('jendela', e); };
  let atas = false;
  const pantau = setInterval(() => {
    if (win.isDestroyed()) return clearInterval(pantau);
    let kini = false;
    if (win.isFocused() && win.isVisible() && !win.isMinimized()) {
      const c = screen.getCursorScreenPoint(), b = win.getBounds();
      const y = win.isMaximized() ? Math.max(b.y, screen.getDisplayMatching(b).bounds.y) : b.y;
      kini = c.x >= b.x && c.x < b.x + b.width && c.y >= y - 2 && c.y < y + (atas ? 66 : 8);
    }
    if (kini !== atas) { atas = kini; kirim({ atas }); }
  }, 90);
  win.on('maximize', () => kirim({ penuh: true }));
  win.on('unmaximize', () => kirim({ penuh: false }));
  win.on('closed', () => clearInterval(pantau));
  ipcMain.on('jendela', (e, a) => {
    if (e.sender !== win.webContents) return;
    if (a === 'kecil') win.minimize();
    else if (a === 'besar') win.isMaximized() ? win.unmaximize() : win.maximize();
    else if (a === 'tutup') win.close();
  });
}

app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.on('window-all-closed', () => app.quit());
