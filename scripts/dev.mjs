import { spawn } from 'node:child_process';

const serverProc = spawn(process.execPath, ['./server/index.js'], {
  stdio: 'inherit',
  env: process.env,
});

const clientProc = spawn(
  process.execPath,
  ['./node_modules/vite/bin/vite.js', '--port', '5173', '--strictPort'],
  {
    cwd: './client',
    stdio: 'inherit',
    env: process.env,
  }
);

function shutdown() {
  serverProc.kill();
  clientProc.kill();
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

serverProc.on('exit', (code) => {
  if (code && code !== 0) {
    clientProc.kill();
    process.exit(code);
  }
});

clientProc.on('exit', (code) => {
  if (code && code !== 0) {
    serverProc.kill();
    process.exit(code);
  }
});
