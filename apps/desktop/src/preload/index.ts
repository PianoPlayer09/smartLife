import { contextBridge } from "electron";

contextBridge.exposeInMainWorld("smartLife", {
  platform: process.platform
});
