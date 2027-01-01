const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
// Lets expo-sqlite run in the browser. Phones do not need this.
config.resolver.assetExts.push('wasm');

module.exports = config;
