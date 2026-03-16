const { spawn } = require('node:child_process');
const path = require('node:path');

const command = process.argv[2];
const extraArgs = process.argv.slice(3);
const supportedCommands = new Set(['dev', 'build', 'start']);

if (!supportedCommands.has(command)) {
    console.error(`Unsupported Next command: ${command || '(missing)'}`);
    process.exit(1);
}

const projectRoot = path.resolve(__dirname, '..');
const nextBin = require.resolve('next/dist/bin/next');
const nextArgs = [nextBin, command, ...extraArgs];

if (command === 'dev' && !extraArgs.includes('--webpack') && !extraArgs.includes('--turbopack')) {
    nextArgs.push('--webpack');
}

const child = spawn(process.execPath, nextArgs, {
    cwd: projectRoot,
    stdio: 'inherit',
    env: {
        ...process.env,
        NEXT_IGNORE_INCORRECT_LOCKFILE: process.env.NEXT_IGNORE_INCORRECT_LOCKFILE || '1'
    }
});

child.on('exit', (code, signal) => {
    if (signal) {
        process.kill(process.pid, signal);
        return;
    }

    process.exit(code ?? 0);
});
