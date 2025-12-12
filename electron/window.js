import { BrowserWindow, screen } from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let win = null;

/**
 * Creates the main hidden BrowserWindow for the tray app.
 * 
 * Features:
 * - Frameless, non-resizable window
 * - Hidden by default and excluded from taskbar
 * - Preload script attached for secure renderer API
 * - Auto-hides when the window loses focus
 */
export function createWindow() {
  win = new BrowserWindow({
    width: 320,
    height: 384,
    frame: false,
    resizable: false,
    show: false,
    skipTaskbar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    }
  });

  const devUrl = process.env.VITE_DEV_SERVER_URL;
  const prodPath = path.join(process.resourcesPath, 'app.asar/dist/index.html');


  if (devUrl) win.loadURL(devUrl);
  else win.loadFile(prodPath);

  // Hide window when it loses focus
  win.on('blur', () => {
    setTimeout(() => {
      if (win && !win.isFocused()) win.hide();
    }, 100);
  });
}

/**
 * Shows or hides the main window at the top-right of the primary display.
 * 
 * Called by the tray icon click.
 */
export function toggleWindowPosition() {
  if (!win) return;

  const { width: screenWidth } = screen.getPrimaryDisplay().workAreaSize;

  const windowWidth = 320;
  const windowHeight = 384;

  win.setBounds({
    x: screenWidth - windowWidth - 10,
    y: 10,
    width: windowWidth,
    height: windowHeight
  });

  win.isVisible() ? win.hide() : win.show();
}
