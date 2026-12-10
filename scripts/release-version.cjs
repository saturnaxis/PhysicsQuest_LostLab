const fs = require('node:fs');
const path = require('node:path');

// One canonical version parser for local builds and CI release packaging.
function parseReleaseVersion(version) {
  const parts = typeof version === 'string' ? version.split('.') : [];
  const valid = parts.length === 3 && parts.every(part => part.length > 0 &&
    (part.length === 1 || part[0] !== '0') && [...part].every(c => c >= '0' && c <= '9'));
  if (!valid) throw Error(`Expected three numeric semantic version components in package.json; received ${JSON.stringify(version)}`);
  return {version, display: `${parts[0]}.${parts[1]}.${parts[2].padStart(2, '0')}`};
}
function readReleaseVersion(root = path.resolve(__dirname, '..')) {
  return parseReleaseVersion(JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version);
}
if (require.main === module) console.log(readReleaseVersion().display);
module.exports = {parseReleaseVersion, readReleaseVersion};
