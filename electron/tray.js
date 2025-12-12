import { Tray, Menu, nativeImage, app } from "electron";
import { toggleWindowPosition } from "./window.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let tray = null;

/**
 * Creates and initializes the system tray icon for the app.
 *
 * Features:
 * - Sets the tray icon and tooltip
 * - Adds a context menu with a Close option
 * - Opens or hides the main window on click
 */
export function createTray() {
  const iconPath = path.join(__dirname, "assets/icon.png");
  const icon = nativeImage.createFromPath(iconPath);

  tray = new Tray(icon);
  tray.setToolTip("My Tray App");

  tray.setContextMenu(
    Menu.buildFromTemplate([{ label: "Close", click: () => app.quit() }])
  );

  // Toggle the main window when the tray icon is clicked
  tray.on("click", toggleWindowPosition);
}
