const { execFile } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vscode = require('vscode');

// Windows searches the current folder before PATH, and that folder is the user's project.
function resolve(command) {
  if (process.platform !== 'win32' || path.isAbsolute(command)) return command;
  const names = path.extname(command) ? [command] : [`${command}.exe`, `${command}.cmd`];
  const folders = (process.env.PATH || '').split(path.delimiter).filter(path.isAbsolute);
  return folders.flatMap((folder) => names.map((name) => path.join(folder, name))).find((file) => fs.existsSync(file));
}

function format(command, text, cwd) {
  return new Promise((done, fail) => {
    const file = resolve(command);
    if (!file) return fail({ code: 'ENOENT' });
    const options = { cwd, env: { ...process.env, NoDefaultCurrentDirectoryInExePath: '1' }, maxBuffer: 16 * 1024 * 1024 };
    const callback = (error, stdout, stderr) => (error ? fail({ code: error.code, stderr }) : done(stdout));
    // Node refuses to start a .cmd file directly.
    const child = /\.(cmd|bat)$/i.test(file)
      ? execFile(process.env.ComSpec || 'cmd.exe', ['/d', '/s', '/c', `""${file}" format -"`],
          { ...options, windowsVerbatimArguments: true }, callback)
      : execFile(file, ['format', '-'], options, callback);
    child.stdin.on('error', () => {});
    child.stdin.end(text);
  });
}

async function provideDocumentFormattingEdits(document) {
  const command = vscode.workspace.getConfiguration('udav').get('path') || 'udav';
  // `udav format -` reads .editorconfig from the current folder.
  const cwd = document.uri.scheme === 'file' ? path.dirname(document.uri.fsPath) : os.homedir();
  const text = document.getText();
  try {
    const formatted = await format(command, text, cwd);
    if (formatted === text) return [];
    return [vscode.TextEdit.replace(new vscode.Range(document.positionAt(0), document.positionAt(text.length)), formatted)];
  } catch (error) {
    vscode.window.showWarningMessage(
      error.stderr?.trim()
        ? `Udav: ${error.stderr.trim()}`
        : `Udav: не вдалося запустити "${command}". Встановіть Udav 4.0 або новіший чи вкажіть udav.path.`
    );
    return [];
  }
}

function activate(context) {
  context.subscriptions.push(
    vscode.languages.registerDocumentFormattingEditProvider('udav', { provideDocumentFormattingEdits })
  );
}

module.exports = { activate };
