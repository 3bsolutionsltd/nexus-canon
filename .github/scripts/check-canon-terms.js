const fs = require('fs');
const path = require('path');

const PROHIBITED_TERMS = {
  'chatbot': 'Digital Worker',
  'chat bot': 'Digital Worker',
  'ai widget': 'Capacity Unit',
  'saas tool': 'Capacity Infrastructure',
  'user tool': 'Digital Worker / Capability',
  'copilot': 'Digital Worker',
  'prompt engineering': 'Digital Worker Instruction Architecture'
};

function scanDirectory(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      if (!file.startsWith('.') && file !== 'node_modules') {
        scanDirectory(filePath, fileList);
      }
    } else if (file.endsWith('.md') || file.endsWith('.json')) {
      fileList.push(filePath);
    }
  });
  return fileList;
}

let violations = 0;
const files = scanDirectory(process.cwd());

files.forEach(filePath => {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');

  lines.forEach((line, index) => {
    Object.keys(PROHIBITED_TERMS).forEach(prohibited => {
      const regex = new RegExp(\\b\\b, 'gi');
      if (regex.test(line)) {
        console.error(\x1b[31m[CCE VIOLATION]\x1b[0m :);
        console.error(   Found prohibited term: "");
        console.error(   Use canonical term instead: ""\n);
        violations++;
      }
    });
  });
});

if (violations > 0) {
  console.error(\x1b[31mCanon Consistency Engine Failed:  terminology violation(s) found.\x1b[0m);
  process.exit(1);
} else {
  console.log('\x1b[32mCanon Consistency Engine Passed: Terminology Lock intact.\x1b[0m');
}
