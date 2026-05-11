const fs = require('fs');

const fixFile = (path) => {
  let content = fs.readFileSync(path, 'utf8');
  content = content.replace(/\\`/g, "`");
  content = content.replace(/\\\$/g, "$");
  fs.writeFileSync(path, content, 'utf8');
};

const files = [
  'server.ts',
  'src/pages/Onboarding.tsx',
  'src/pages/Dashboard.tsx',
  'src/pages/BackendGuide.tsx',
  'src/pages/CodeChallenge.tsx'
];

files.forEach(fixFile);
console.log('Fixed files');
