// Abre Chrome DevTools MCP en Brave, con un perfil temporal sin cuentas ni contraseñas.
// Busca Brave en este PC para que el proyecto funcione igual en todos los equipos.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const brave = [process.env.LOCALAPPDATA, process.env.ProgramFiles, process.env['ProgramFiles(x86)']]
  .filter(Boolean)
  .map((base) => join(base, 'BraveSoftware', 'Brave-Browser', 'Application', 'brave.exe'))
  .find(existsSync);

if (!brave) {
  console.error('No se encontró Brave en este PC. Instálalo desde https://brave.com y vuelve a intentarlo.');
  process.exit(1);
}

const orden = `npx -y chrome-devtools-mcp@1.16.0 --isolated --no-usage-statistics --no-performance-crux --executablePath "${brave}"`;
const hijo = spawn(orden, { shell: true, stdio: 'inherit' });
hijo.on('exit', (codigo) => process.exit(codigo ?? 1));
