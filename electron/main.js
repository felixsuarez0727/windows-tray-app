import { app } from 'electron';
import path from 'path';
import { createWindow } from './window.js';
import { createTray } from './tray.js';
import './ipc/system.js';


/**
 * Ensures only a single instance of the app is running.
 * If a second instance is started, it will focus the existing window.
 */
if (!app.requestSingleInstanceLock()) {
  app.quit();
  process.exit(0);
}

app.on('second-instance', () => {
  try {
    createWindow();
  } catch (err) {
    console.error('[Electron] Error on second-instance handler:', err);
  }
});

const startedAtLogin = app.getLoginItemSettings().wasOpenedAtLogin;

/**
 * Main app initialization
 * 
 * Features:
 * - Configures auto-start with Windows login
 * - Creates main window and tray icon
 */
app.whenReady().then(() => {
  console.log('[Electron] App is ready.');
  console.log('[Electron] EXEC PATH:', process.execPath);
  console.log('[Electron] ARGV:', process.argv);

  // Set a fixed userData folder
  const userDataPath = path.join(app.getPath('appData'), 'TrayApp');
  app.setPath('userData', userDataPath);
  console.log('[Electron] userData path set to:', userDataPath);

  // Auto-start app on Windows login
  app.setLoginItemSettings({
    openAtLogin: true,
    openAsHidden: false,
    path: process.execPath,
    args: ['--hidden']
  });

  createTray();
  
  if (!startedAtLogin && !process.argv.includes('--hidden')) {
    createWindow();
  }
});

// Catch uncaught exceptions in the main process
process.on('uncaughtException', (err) => {
  console.error('[Electron] Uncaught Exception in main:', err);
});