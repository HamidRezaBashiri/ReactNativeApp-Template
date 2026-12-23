// Initialize Unistyles v3 BEFORE any component or StyleSheet.create executes.
import './src/theme/unistyles';
import 'react-native-gesture-handler';

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
