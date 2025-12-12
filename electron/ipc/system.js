import os from "os";
import { ipcMain } from "electron";
import { runPowershellList } from "../utils/powershell.js";

/**
 * Handles system-related IPC calls from the renderer process.
 * Uses runPowershellList for commands that need PowerShell.
 */

// Returns a list of installed Start menu apps
ipcMain.handle("system:getApps", () =>
  runPowershellList("Get-StartApps | Select-Object -ExpandProperty Name")
);

// Returns a list of local users
ipcMain.handle("system:getUsers", () =>
  runPowershellList("Get-LocalUser | Select-Object -ExpandProperty Name")
);

// Returns the currently logged-in user
ipcMain.handle("system:getCurrentUser", () => os.userInfo().username);
