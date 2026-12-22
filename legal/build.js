// Une legal/src en un solo archivo sin dependencias de red: assets/legal.html
const fs = require('fs'), p = require('path'), r = f => fs.readFileSync(p.join(__dirname, f), 'utf8');
const js = ['vendor/jszip.min.js', 'src/modelo.js', 'src/comparar.js', 'src/docx.js', 'src/utiles.js', 'src/plantillas.js', 'src/app.js'].map(f => f === 'src/app.js' ? r(f).replace('/*DESPACHO*/', () => r('src/despacho.js')) : r(f)).join('\n;\n').replace(/<\/script/gi, '<\\/script');
const html = r('src/index.html').replace('/*CSS*/', () => r('src/app.css')).replace('/*DICC*/', () => r('src/diccionario.txt')).replace('/*JS*/', () => js);
fs.writeFileSync(p.join(__dirname, '../assets/legal.html'), html);
console.log('assets/legal.html', Math.round(html.length / 1024) + ' KB');
