import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const core = require(path.resolve('node_modules/@bubblewrap/core/dist/index.js'));
const { loadOrCreateConfig } = require(path.resolve('node_modules/@bubblewrap/cli/dist/lib/config.js'));

const repoRoot = process.cwd();
const twaDir = path.join(repoRoot, 'android');
const envFile = path.join(repoRoot, '.env');

const envText = fs.existsSync(envFile) ? fs.readFileSync(envFile, 'utf8') : '';
const getEnvVar = (name) => {
  const m = envText.match(new RegExp(`^${name}=(.*)$`, 'm'));
  return m ? m[1].trim() : '';
};

const keystorePath =
  process.env.BUBBLEWRAP_KEYSTORE_PATH ||
  getEnvVar('BUBBLEWRAP_KEYSTORE_PATH') ||
  path.join(os.homedir(), '.bubblewrap', 'keystores', 'universefacts-upload.keystore');
const ksPass = process.env.BUBBLEWRAP_KEYSTORE_PASSWORD || getEnvVar('BUBBLEWRAP_KEYSTORE_PASSWORD');
const keyPass = process.env.BUBBLEWRAP_KEY_PASSWORD || getEnvVar('BUBBLEWRAP_KEY_PASSWORD');
const keyAlias = 'universefacts';

if (!fs.existsSync(keystorePath)) {
  throw new Error(`Signing keystore not found at ${keystorePath}. Generate one with keytool before building releases.`);
}
if (!ksPass || !keyPass) {
  throw new Error('Set BUBBLEWRAP_KEYSTORE_PASSWORD and BUBBLEWRAP_KEY_PASSWORD in environment or untracked .env.');
}

const config = await loadOrCreateConfig();
const jdkHelper = new core.JdkHelper(process, config);
const sdkTools = await core.AndroidSdkTools.create(process, config, jdkHelper);
const jarSigner = new core.JarSigner(jdkHelper);
const sdkEnv = sdkTools.getEnv();

const gradlewCmd = process.platform === 'win32' ? 'cmd.exe' : path.join(twaDir, 'gradlew');
const gradlePrefix = process.platform === 'win32' ? ['/c', path.join(twaDir, 'gradlew.bat')] : [];

function runGradle(task) {
  execFileSync(gradlewCmd, [...gradlePrefix, task, '--no-daemon'], {
    cwd: twaDir,
    env: sdkEnv,
    stdio: 'inherit',
  });
}

console.log('[1/3] Building Debug APK...');
runGradle('assembleDebug');

console.log('[2/3] Building & Signing Release APK...');
runGradle('assembleRelease');

const releaseApkRaw = path.join(twaDir, 'app', 'build', 'outputs', 'apk', 'release', 'app-release-unsigned.apk');
const releaseApkAligned = path.join(twaDir, 'app-release-unsigned-aligned.apk');
const releaseApkSigned = path.join(twaDir, 'app-release-signed.apk');
const buildToolsDir = path.join(config.androidSdkPath, 'build-tools', core.AndroidSdkTools.BUILD_TOOLS_VERSION || '36.1.0');
const zipalignBin = path.join(buildToolsDir, process.platform === 'win32' ? 'zipalign.exe' : 'zipalign');
const apksignerJar = path.join(buildToolsDir, 'lib', 'apksigner.jar');
const javaBin = path.join(jdkHelper.getJavaBin(), process.platform === 'win32' ? 'java.exe' : 'java');

execFileSync(zipalignBin, ['-v', '-f', '-p', '4', releaseApkRaw, releaseApkAligned], { cwd: twaDir, env: sdkEnv, stdio: 'pipe' });
execFileSync(
  javaBin,
  [
    '-Xmx1024M',
    '-Xss1m',
    '-jar',
    apksignerJar,
    'sign',
    '--ks',
    keystorePath,
    '--ks-key-alias',
    keyAlias,
    '--ks-pass',
    `pass:${ksPass}`,
    '--key-pass',
    `pass:${keyPass}`,
    '--out',
    releaseApkSigned,
    releaseApkAligned,
  ],
  { cwd: twaDir, env: sdkEnv, stdio: 'pipe' },
);
fs.rmSync(releaseApkAligned, { force: true });

console.log('[3/3] Building & Signing Release App Bundle (AAB)...');
runGradle('bundleRelease');

const releaseAabRaw = path.join(twaDir, 'app', 'build', 'outputs', 'bundle', 'release', 'app-release.aab');
const releaseAabSigned = path.join(twaDir, 'app-release-bundle.aab');
await jarSigner.sign({ path: keystorePath, alias: keyAlias }, ksPass, keyPass, releaseAabRaw, releaseAabSigned);

console.log('TWA builds completed:');
console.log(' - Debug APK: ', path.join(twaDir, 'app', 'build', 'outputs', 'apk', 'debug', 'app-debug.apk'));
console.log(' - Signed APK:', releaseApkSigned);
console.log(' - Signed AAB:', releaseAabSigned);
