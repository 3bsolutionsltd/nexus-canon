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

const VOCABULARY_REFERENCE_FILES = new Set([
  path.join('01-ontology', 'canonical-definitions.md'),
  path.join('07-meta-layer', 'consistency-audit-checklist.md')
]);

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
  const relativePath = path.relative(process.cwd(), filePath);
  if (VOCABULARY_REFERENCE_FILES.has(relativePath)) {
    return;
  }
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');

  lines.forEach((line, index) => {
    Object.keys(PROHIBITED_TERMS).forEach(prohibited => {
      const regex = new RegExp(`\\b${prohibited.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\$&')}\\b`, 'i');
      if (regex.test(line)) {
        console.error(`[CCE VIOLATION] ${filePath}:${index + 1}`);
        console.error(`  Found prohibited term: "${prohibited}"`);
        console.error(`  Use canonical term instead: "${PROHIBITED_TERMS[prohibited]}"`);
        violations++;
      }
    });
  });
});

if (violations > 0) {
  console.error(`Canon Consistency Engine Failed: ${violations} terminology violation(s) found.`);
  process.exit(1);
} else {
  console.log('Canon Consistency Engine Passed: Terminology Lock intact.');
}
