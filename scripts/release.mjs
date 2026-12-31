// Releases the packages to npm and the docs to Vercel together.
// If a step fails, fix the problem and run it again. Finished steps are skipped or safe to repeat.
import { execFileSync } from 'node:child_process'
import { rmSync } from 'node:fs'

const VERCEL = [
  '--yes',
  'vercel@69.10.0',
  '--scope',
  'michael-drotars-projects',
]

const run = (command, ...args) =>
  execFileSync(command, args, { stdio: 'inherit' })
const read = (command, ...args) =>
  execFileSync(command, args, {
    encoding: 'utf8',
    stdio: ['inherit', 'pipe', 'inherit'],
  }).trim()

function stop(reason) {
  console.error(`Nothing was released: ${reason}`)
  process.exit(1)
}

function canRun(command, ...args) {
  try {
    execFileSync(command, args, { stdio: 'ignore' })
    return true
  } catch {
    return false
  }
}

run('git', 'fetch', 'origin', 'main')
if (read('git', 'branch', '--show-current') !== 'main')
  stop('switch to main first.')
if (read('git', 'status', '--porcelain'))
  stop('commit or remove your local changes first.')
if (!canRun('git', 'merge-base', '--is-ancestor', 'origin/main', 'HEAD'))
  stop('pull the latest main first.')
if (!canRun('npm', 'whoami')) stop('sign in with `npm login` first.')
if (!canRun('npx', ...VERCEL, 'whoami'))
  stop('sign in with `npx vercel login` first.')

// Files left over from earlier builds would be published too.
for (const name of ['focus-tracker-js', 'react-focus-tracker'])
  rmSync(`packages/${name}/dist`, { recursive: true, force: true })

run('npx', 'turbo', 'run', 'build', 'lint', 'test')

run('npx', 'changeset', 'version')
run('npm', 'install', '--package-lock-only', '--ignore-scripts')
if (read('git', 'status', '--porcelain')) {
  run('git', 'add', '--all')
  run('git', 'commit', '-m', 'Release packages')
}

// Build the docs before publishing, since a published package can't be taken back.
const docs = read(
  'npx',
  ...VERCEL,
  'deploy',
  '--prod',
  '--skip-domain',
  '--yes',
  '--archive',
  'tgz',
  '--project',
  'focus-tracker-docs',
).match(/https:\/\/[a-z0-9-]+\.vercel\.app/)?.[0]
if (!docs) stop('Vercel gave no address for the new docs.')

run('npx', 'changeset', 'publish')
run('npx', ...VERCEL, 'promote', docs, '--yes')
run('git', 'push', '--follow-tags', 'origin', 'main')
