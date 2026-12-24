// Jembatan kecil antara halaman dan jendela Windows
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('StarDesktop', {
  aksi: a => ipcRenderer.send('jendela', String(a)),
  saat: fn => ipcRenderer.on('jendela', (_, e) => fn(e))
});
