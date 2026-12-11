const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const dest = path.join(root, 'www');
fs.rmSync(dest, {recursive:true, force:true});
fs.mkdirSync(dest, {recursive:true});
for (const name of ['index.html','styles.css','app.js','sw.js','manifest.webmanifest']) fs.copyFileSync(path.join(root,name), path.join(dest,name));
fs.cpSync(path.join(root,'assets'),path.join(dest,'assets'),{recursive:true});
console.log('Prepared Capacitor web bundle in www/');
