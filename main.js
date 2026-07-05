const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow () {
  const mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    autoHideMenuBar: true, // إخفاء الشريط العلوي لتجربة مستخدم (POS) حقيقية
    webPreferences: {
      nodeIntegration: false, // ممارسة أمنية ممتازة
      contextIsolation: true
    }
  });

  // تحميل ملف الواجهة الخاص بك
  mainWindow.loadFile('index.html');
  
  // فتح التطبيق بوضع ملء الشاشة أو التكبير الأقصى لتناسب الكاشير
  mainWindow.maximize();
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
