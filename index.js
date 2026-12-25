// Initialize Unistyles v3 BEFORE any component or StyleSheet.create executes.
import './src/theme/unistyles';
import 'react-native-gesture-handler';

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import { logger } from './src/shared/logging';
import { services } from './src/shared/services';

// Register background push handler before registering the root component.
services.push.registerBackgroundHandler(async (message) => {
  logger.debug('Background push received', { messageId: message.messageId });
});

AppRegistry.registerComponent(appName, () => App);
