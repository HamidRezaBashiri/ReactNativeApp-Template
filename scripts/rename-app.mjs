#!/usr/bin/env node
/**
 * Safely updates bundle identifiers, app display name, deep-link scheme, and
 * Keychain prefixes across JS, Android, and iOS config files.
 *
 * Usage:
 *   node scripts/rename-app.mjs --name "My App" --id "com.example.myapp" --scheme "myapp" --domain "app.example.com"
 */
import fs from 'node:fs';
import path from 'node:path';

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token.startsWith('--') && i + 1 < argv.length) {
      args[token.slice(2)] = argv[i + 1];
      i += 1;
    }
  }
  return args;
}

const args = parseArgs(process.argv.slice(2));
const { name, id, scheme, domain } = args;

if (!name || !id || !scheme || !domain) {
  console.error(
    'Usage: node scripts/rename-app.mjs --name "My App" --id "com.example.myapp" --scheme "myapp" --domain "app.example.com"',
  );
  process.exit(1);
}

if (!/^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/i.test(id)) {
  console.error(`Invalid bundle/application ID: ${id}`);
  process.exit(1);
}

if (!/^[a-z][a-z0-9+.-]*$/.test(scheme)) {
  console.error(`Invalid deep-link scheme: ${scheme}`);
  process.exit(1);
}

const root = process.cwd();

function replaceInFile(relPath, replacements) {
  const fullPath = path.join(root, relPath);
  if (!fs.existsSync(fullPath)) {
    console.warn(`Skipped missing file: ${relPath}`);
    return;
  }
  let content = fs.readFileSync(fullPath, 'utf8');
  let changed = false;
  for (const [pattern, replacement] of replacements) {
    const next = content.replace(pattern, replacement);
    if (next !== content) {
      content = next;
      changed = true;
    }
  }
  if (changed) {
    fs.writeFileSync(fullPath, content, 'utf8');
    console.log(`Updated ${relPath}`);
  }
}

replaceInFile('app.json', [[/"displayName":\s*"[^"]*"/, `"displayName": "${name}"`]]);
replaceInFile('android/app/src/main/res/values/strings.xml', [
  [/<string name="app_name">[^<]*<\/string>/, `<string name="app_name">${name}</string>`],
]);
replaceInFile('android/app/build.gradle', [
  [/applicationId "com\.apptemplate"/, `applicationId "${id}"`],
  [/resValue "string", "build_config_package", "com\.apptemplate"/g, `resValue "string", "build_config_package", "${id}"`],
]);
replaceInFile('android/app/src/main/AndroidManifest.xml', [
  [/android:scheme="apptemplate"/, `android:scheme="${scheme}"`],
  [/android:host="app\.example\.com"/, `android:host="${domain}"`],
]);
replaceInFile('ios/AppTemplate/Info.plist', [
  [/<key>CFBundleDisplayName<\/key>\s*<string>[^<]*<\/string>/, `<key>CFBundleDisplayName</key>\n\t<string>${name}</string>`],
  [/<string>com\.apptemplate\.deeplink<\/string>/, `<string>${id}.deeplink</string>`],
  [/<string>apptemplate<\/string>/, `<string>${scheme}</string>`],
]);
replaceInFile('ios/AppTemplate/AppTemplate.entitlements', [
  [/applinks:app\.example\.com/, `applinks:${domain}`],
]);
replaceInFile('ios/AppTemplate.xcodeproj/project.pbxproj', [
  [/PRODUCT_BUNDLE_IDENTIFIER = com\.apptemplate;/g, `PRODUCT_BUNDLE_IDENTIFIER = ${id};`],
]);
replaceInFile('src/shared/storage/secureStorage.native.ts', [
  [/const SERVICE_PREFIX = 'com\.apptemplate\.secure\.';/, `const SERVICE_PREFIX = '${id}.secure.';`],
]);
replaceInFile('src/features/auth/services/biometrics.ts', [
  [/com\.apptemplate\.secure\./, `${id}.secure.`],
]);

console.log('\nDone. Next steps: update .env* values, generate app icons/splash assets, and rebuild native apps.');
