const { contextBridge, ipcRenderer } = require("electron");
const fs = require("fs");

contextBridge.exposeInMainWorld("electronAPI", {
  // For button clicks - invokes the IPC handler
  openImageDialog: () => ipcRenderer.invoke("open-image-dialog"),
  
  // For menu events - listen for events sent from application menu
  onAddImage: (cb) => ipcRenderer.on("menu:add-image", cb),
  offAddImage: (cb) => ipcRenderer.removeListener("menu:add-image", cb),
  onRemoveImage: (cb) => ipcRenderer.on("menu:remove-image", cb),
  offRemoveImage: (cb) => ipcRenderer.removeListener("menu:remove-image", cb),
  
  loadImage: (filePath) => {
    const data = fs.readFileSync(filePath);
    const blob = new Blob([data], { type: "image/*" });
    return URL.createObjectURL(blob);
  },
});