const { execFile, spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vscode = require('vscode');
const { LanguageClient } = require('vscode-languageclient/node');

let client;

// Windows searches the current folder before PATH, so neither udav nor its python may start from the project.
const environment = () => ({
  cwd: os.homedir(),
  windowsHide: true,
  env: { ...process.env, NoDefaultCurrentDirectoryInExePath: '1' },
});

function resolve(command) {
  if (process.platform !== 'win32' || path.isAbsolute(command)) return command;
  const names = path.extname(command) ? [command] : [`${command}.exe`, `${command}.cmd`];
  const folders = (process.env.PATH || '').split(path.delimiter).filter(path.isAbsolute);
  return folders.flatMap((folder) => names.map((name) => path.join(folder, name))).find((file) => fs.existsSync(file));
}

// Node refuses to start a .cmd file directly.
function launch(file, argument) {
  if (!/\.(cmd|bat)$/i.test(file)) return [file, [argument], environment()];
  return [process.env.ComSpec || 'cmd.exe', ['/d', '/s', '/c', `""${file}" ${argument}"`],
    { ...environment(), windowsVerbatimArguments: true }];
}

function versionOf(file) {
  return new Promise((done) => {
    execFile(...launch(file, '--version'), (error, stdout) => {
      const found = !error && /^udav (\d+)\.(\d+)/.exec(stdout);
      done(found ? { major: Number(found[1]), minor: Number(found[2]) } : undefined);
    });
  });
}

async function activate() {
  const command = vscode.workspace.getConfiguration('udav').get('path') || 'udav';
  const file = resolve(command);
  const version = file && (await versionOf(file));
  if (!version || version.major < 4 || (version.major === 4 && version.minor < 1)) {
    vscode.window.showWarningMessage(
      `Udav: для помилок, підказок і форматування потрібен Udav 4.1.0 або новіший, а "${command}" ` +
        `${version ? 'старіший' : 'не вдалося запустити'}. Задайте udav.path чи оновіть Udav і перезавантажте вікно.`
    );
    return;
  }
  client = new LanguageClient(
    'udav',
    'Udav',
    async () => spawn(...launch(file, 'lsp')),
    { documentSelector: [{ scheme: 'file', language: 'udav' }, { scheme: 'untitled', language: 'udav' }] }
  );
  await client.start();
}

function deactivate() {
  return client?.stop();
}

module.exports = { activate, deactivate };
