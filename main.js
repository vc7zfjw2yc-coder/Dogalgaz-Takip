const { app, BrowserWindow } = require('electron');
const path = require('path');
function create() {
  const w = new BrowserWindow({ width: 520, height: 900, autoHideMenuBar: true, title: 'Doğalgaz Takip', icon: path.join(__dirname, 'icon.png') });
  w.loadFile(path.join(__dirname, 'www', 'index.html'));
}
app.whenReady().then(create);
app.on('window-all-closed', () => app.quit());
