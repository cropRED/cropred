// cropRED: Node-RED settings. The add-on controls port, paths and authentication.
module.exports = {
  mqttReconnectTime: 15000,
  serialReconnectTime: 15000,
  debugMaxLength: 1000,
  functionGlobalContext: {},
  // "default" lives in memory; "file" survives restarts and updates (folder context/ in the persistent add-on folder).
  contextStorage: {
    default: { module: "memory" },
    file: { module: "localfilesystem" },
  },
  paletteCategories: ["home_assistant", "home_assistant entities", "subflows", "common", "function", "network", "sequence", "parser", "storage"],
  logging: { console: { level: "info", metrics: false, audit: false } },
  editorTheme: { projects: { enabled: false } },
};
