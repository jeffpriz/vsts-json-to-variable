// Copies only the files the task needs at runtime into ../_package/Json2Variable
// so the .vsix contains the bundled script and task.json, not node_modules or sources.
const fs = require('fs');
const path = require('path');

const taskDir = path.resolve(__dirname, '..');
const stageRoot = path.resolve(taskDir, '..', '_package');
const outDir = path.join(stageRoot, 'Json2Variable');

fs.rmSync(stageRoot, { recursive: true, force: true });
fs.mkdirSync(path.join(outDir, 'dist'), { recursive: true });

const files = ['task.json', 'icon.png', path.join('dist', 'json2variable.js')];
for (const f of files) {
    fs.copyFileSync(path.join(taskDir, f), path.join(outDir, f));
}
console.log(`Staged ${files.length} files to ${outDir}`);
