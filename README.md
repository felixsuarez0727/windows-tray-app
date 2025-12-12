# Tray App - Windows Desktop Application

A **Windows tray application** built with **Electron**, **Vue 3**, and **Tailwind CSS**.

The app runs in the system tray, providing quick access to system information with a clean, minimal interface.


## Tech Stack

* **Electron** – Desktop app framework for Windows
* **Vue 3** – Frontend framework for reactive UI
* **Tailwind CSS** – Utility-first CSS for styling
* **Vite** – Development and build tool
* **Node.js** – Backend runtime
* **PowerShell** – For retrieving system apps and users
* **JavaScript / TypeScript** – Application logic and type safety


## Features Implemented

* **Windows tray application** with persistent tray icon
* **Frameless, borderless window** (no minimize, close, maximize buttons)
* **Window toggles** when clicking the tray icon
* **Window auto-hides** when losing focus
* **Three main views**:

  * **Home** – Top bar with buttons to switch between Apps and Users views
  * **Apps** – Lists installed applications in the system
  * **Users** – Lists system users and highlights the currently logged-in user
* **System information fetched via PowerShell scripts**
* **Bonus features** implemented:

  * Auto-start on Windows login
  * MSI installer ready


## Project Structure
```
📁 electron
├── 📁 ipc
│   └── system.js        # Handles system-related IPC calls
├── 📁 utils
│   └── powershell.js    # Executes PowerShell commands
├── main.js              # Electron entry point
├── preload.js           # Exposes secure API for renderer
├── tray.js              # Configures tray icon and menu
└── window.js            # Creates and controls hidden main window

📁 src
├── 📁 components        # Reusable Vue components
├── 📁 views
│   ├── 📁 Apps
│   │   ├── components
│   │   │   └── AppItem.vue
│   │   └── Apps.vue
│   ├── 📁 Home
│   │   ├── components
│   │   │   └── HomeItem.vue
│   │   └── Home.vue
│   └── 📁 Users
│       ├── components
│       │   └── UserItem.vue
│       └── Users.vue
├── App.vue
├── main.ts
└── style.css
```

## Electron Details

* **main.js**

  * Ensures single-instance lock
  * Configures auto-start at Windows login
  * Initializes main window and tray icon
  * Global error handling

* **preload.js**

  * Exposes secure IPC methods to the renderer: `getApps`, `getUsers`, `getCurrentUser`

* **tray.js**

  * Creates tray icon with tooltip and context menu
  * Handles click events to show/hide the main window

* **window.js**

  * Frameless, hidden main window
  * Auto-hide when losing focus

* **ipc/system.js**

  * IPC handlers calling powershell
  * Returns installed apps and local users
  * Returns current Windows user

* **utils/powershell.js**

  * Executes PowerShell commands
  * Returns output as array of strings


## Frontend (Vue 3 + Tailwind)

* **Home.vue**:

  * Top navigation bar
  * Two buttons: **Apps** and **Users**
  * Uses Tailwind for layout and styling

* **Apps.vue**:

  * Fetches installed applications via `electronAPI.getApps()`
  * Lists apps using `AppItem.vue`

* **Users.vue**:

  * Fetches system users via `electronAPI.getUsers()`
  * Highlights the currently logged-in user
  * Uses `UserItem.vue` for each user entry

* **Tailwind CSS**:

  * Utility-first styling for responsive and clean UI
  * Custom scrollbar and minimal dark theme


## Requirements

- **Windows 10/11** (64-bit)
- **Node.js 18+**
- **PowerShell 5.1+** (included in Windows)
- **npm** or **yarn**


## Getting Started
```bash
# Install dependencies
npm install

# Start development server (Vite + Electron)
npm run dev

# The app will open automatically with hot-reload enabled
```

### Development Notes

- Vite dev server runs on `http://localhost:5173`
- Electron main process reloads on file changes
- Vue components support hot module replacement (HMR)


## Build & Package
```bash
# Build frontend for production
npm run build

# Build Electron app only
npm run build:electron

# Build and create Windows installers (MSI + NSIS)
npm run dist:win
```

### Output Files

After running `npm run dist`, installers will be generated in the `release/` folder:

- `TrayApp-Setup-1.0.0.msi` – MSI installer 
- `TrayApp-Setup-1.0.0.exe` – NSIS installer 

### MSI Installer Features

- ✅ Per-machine installation
- ✅ Desktop shortcut creation
- ✅ Start Menu shortcut
- ✅ Auto-launch after installation
- ✅ Clean uninstall support

---

## Project Commands Reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development mode (Vite + Electron) |
| `npm run dev:vite` | Start Vite dev server only |
| `npm run dev:electron` | Start Electron only (requires Vite running) |
| `npm run build` | Build Vue app for production |
| `npm run build:electron` | Build Electron app |
| `npm run dist` | Build and package for all platforms |
| `npm run dist:win` | Build and create Windows installers |

---

## Limitations

- **Windows only** – Not compatible with macOS or Linux
- **PowerShell dependency** – Requires PowerShell for system info retrieval
- **Single instance** – Only one instance of the app can run at a time

## Troubleshooting

**App doesn't start:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**PowerShell scripts fail:**
```bash
# Check PowerShell execution policy
Get-ExecutionPolicy

# If restricted, run PowerShell as Administrator:
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
```

## Screenshots

*System tray icon with context menu*

<p align="center">
  <img src="./docs/readme_imgs/tray_icon.png" alt="Tray Icon" />
</p>

---

*Main view with Apps and Users buttons*

<p align="center">
  <img src="./docs/readme_imgs/home-view.png" alt="Home View" />
</p>

---

*List of installed Windows applications*

<p align="center">
  <img src="./docs/readme_imgs/apps-view.png" alt="Apps View" />
</p>

---

*System users with current user highlighted*

<p align="center">
  <img src="./docs/readme_imgs/users-view.png" alt="Users View" />
</p>

## Notes

* Uses **Electron + Vue 3 + Tailwind**
* Implements tray app behavior with **auto-hide, frameless window, three views, and PowerShell integration**
* Ready for **MSI packaging** and auto-start on Windows



## Acknowledgments

- Built with Electron
- UI powered by Vue 3
- Styled with Tailwind CSS
- Bundled with Vite