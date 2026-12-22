// Verifica que el entorno del curso está listo.
// Uso: npm run verificar
const { execSync } = require('child_process');

function revisar(nombre, comando, ayuda) {
  try {
    const salida = execSync(comando, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    console.log(`  OK   ${nombre}: ${salida.split('\n')[0]}`);
    return true;
  } catch {
    console.log(`  FALTA ${nombre}. ${ayuda}`);
    return false;
  }
}

console.log('\nVerificando el entorno del curso...\n');
const mayor = Number(process.versions.node.split('.')[0]);
const nodeOk = mayor >= 20;
console.log(`  ${nodeOk ? 'OK  ' : 'FALTA'} Node.js: v${process.versions.node}${nodeOk ? '' : ' (se necesita la versión 20 o superior; instale la versión LTS)'}`);

const resultados = [
  nodeOk,
  revisar('npm', 'npm --version', 'Se instala junto con Node.js.'),
  revisar('Newman', 'npx --no-install newman --version', 'Ejecute: npm install'),
  revisar('Playwright', 'npx --no-install playwright --version', 'Ejecute: npm install'),
];

const todoOk = resultados.every(Boolean);
console.log(todoOk
  ? '\nTodo listo. Si aún no lo hizo, instale el navegador con: npx playwright install chromium\n'
  : '\nHay elementos pendientes. Revise la sección «Si algo falla» del Manual Práctico del Tema 1.\n');
process.exit(todoOk ? 0 : 1);
