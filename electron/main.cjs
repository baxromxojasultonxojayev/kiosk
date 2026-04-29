const { app, BrowserWindow, screen } = require("electron");
const path = require("path");
const isDev = !app.isPackaged;

function createWindow() {
  const { width, height } = screen.getPrimaryDisplay().workAreaSize;

  const win = new BrowserWindow({
    width: width,
    height: height,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, "preload.cjs"),
    },
    fullscreen: !isDev,
    autoHideMenuBar: true,
    kiosk: !isDev,
  });

  if (isDev) {
    win.loadURL("http://localhost:5180");
    win.webContents.openDevTools();
  } else {
    win.loadFile(path.join(__dirname, "../dist/index.html"));
  }

  win.on("close", (e) => {
    if (!isDev) {
      e.preventDefault();
    }
  });

  if (isDev) {
    win.webContents.on("before-input-event", (event, input) => {
      if (input.key === "Escape") {
        app.quit();
      }
    });
  }
}

app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
