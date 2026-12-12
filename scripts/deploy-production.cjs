const { execFileSync, spawnSync } = require('node:child_process');
const { resolve } = require('node:path');
process.chdir(resolve(__dirname, '..'));
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
try {
  if (!/^https:\/\/github\.com\/Harshalp4\/pezvo(?:\.git)?$|^git@github\.com:Harshalp4\/pezvo(?:\.git)?$/.test(git('remote', 'get-url', 'origin'))) throw new Error('Use the Harshalp4/pezvo repository.');
  if (git('branch', '--show-current') !== 'main') throw new Error('Production requires main.');
  if (git('status', '--porcelain')) throw new Error('Commit and push all changes before deploying.');
  const head = git('rev-parse', 'HEAD');
  const remote = git('ls-remote', 'origin', 'refs/heads/main').split(/\s+/)[0];
  if (head !== remote) throw new Error('Local HEAD differs from GitHub main. Sync it before deploying.');
  console.log(`Deploying verified Harshalp4/pezvo main at ${head}`);
  const result = spawnSync('vercel', ['--prod', '--yes'], { stdio: 'inherit' });
  if (result.error) throw result.error;
  process.exit(result.status ?? 1);
} catch (error) {
  console.error(`Deployment blocked: ${error.message}`);
  process.exit(1);
}
