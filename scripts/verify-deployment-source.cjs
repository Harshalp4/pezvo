// Production builds must originate from the canonical website repository.
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

function verify(env, identity) {
  if (env.VERCEL !== '1') return;
  if (identity.repository !== 'Harshalp4/pezvo') throw new Error('Wrong website source. Use Harshalp4/pezvo.');
  if (env.VERCEL_GIT_REPO_OWNER?.toLowerCase() !== 'harshalp4' || env.VERCEL_GIT_REPO_SLUG !== 'pezvo') {
    throw new Error('Deployment blocked: only Harshalp4/pezvo may build this website. Missing Git metadata is also rejected.');
  }
  if (env.VERCEL_ENV === 'production' && env.VERCEL_GIT_COMMIT_REF !== 'main') {
    throw new Error('Deployment blocked: production must use the main branch.');
  }
}

if (require.main === module) {
  try {
    verify(process.env, JSON.parse(readFileSync(join(__dirname, '../deployment-source.json'), 'utf8')));
    console.log('Deployment source verified.');
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}
module.exports = { verify };
