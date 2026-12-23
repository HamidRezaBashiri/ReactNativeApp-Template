const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const { withUnistylesConfig } = require('react-native-unistyles/metro');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {};

module.exports = withUnistylesConfig(mergeConfig(getDefaultConfig(__dirname), config));
