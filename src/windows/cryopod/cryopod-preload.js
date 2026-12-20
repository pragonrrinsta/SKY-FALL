const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("pilot", {
  transcript: (fn) => ipcRenderer.on("cryopod:transcript", (_, text) => fn(text)),
  send: (op, data) => ipcRenderer.invoke("cryopod:action", op, data),
  watch: (fn) => ipcRenderer.on("cryopod:event", (_, data) => fn(data)),
});
