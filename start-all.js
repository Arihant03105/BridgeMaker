import { spawn, execSync } from 'node:child_process';
import process from 'node:process';

console.log('\x1b[36m%s\x1b[0m', '================================================');
console.log('\x1b[36m%s\x1b[0m', '   BridgeMaker Full Stack Starter');
console.log('\x1b[36m%s\x1b[0m', '   Frontend: Vite React | Backend: Python SQL API');
console.log('\x1b[36m%s\x1b[0m', '================================================');

// 1. Initialize SQL Database
console.log('\x1b[33m%s\x1b[0m', '[DB] Initializing SQL database...');
try {
  execSync('python backend/init_db.py', { stdio: 'inherit' });
  console.log('\x1b[32m%s\x1b[0m', '[DB] Database ready.');
} catch (err) {
  console.error('\x1b[31m[DB Error]: Could not initialize database.\x1b[0m', err.message);
}

// 2. Start Python Backend Server (Port 5000)
const backend = spawn('python', ['backend/server.py'], {
  stdio: 'inherit',
  shell: true
});

// 3. Start Vite Frontend Dev Server
const frontend = spawn('npx', ['vite', '--host'], {
  stdio: 'inherit',
  shell: true
});

backend.on('error', (err) => {
  console.error('\x1b[31m[Backend Error]:\x1b[0m', err.message);
});

frontend.on('error', (err) => {
  console.error('\x1b[31m[Frontend Error]:\x1b[0m', err.message);
});

function cleanup() {
  console.log('\nShutting down BridgeMaker servers...');
  try { backend.kill(); } catch {}
  try { frontend.kill(); } catch {}
  process.exit(0);
}

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);
