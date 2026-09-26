const fs = require('fs');
const path = require('path');

const cmpDir = path.join(process.cwd(), '07-meta-layer');
const requiredQuestions = [
  'Is it genuinely new?',
  'Why is it necessary?',
  'How does it relate to every other concept?',
  'Will it still make sense in twenty years?',
  'Can it be taught?',
  'Does it change behavior?'
];

let files = fs.readdirSync(cmpDir).filter(f => f.startsWith('CMP-') || f.endsWith('proposal-template.md'));

let passed = true;
files.forEach(file => {
  const content = fs.readFileSync(path.join(cmpDir, file), 'utf8');
  requiredQuestions.forEach(q => {
    if (!content.includes(q)) {
      console.error(`\x1b[31m[CONCEPT GATE FAILED]\x1b[0m ${file} missing validation question: "${q}"`);
      passed = false;
    }
  });
});

if (!passed) {
  process.exit(1);
} else {
  console.log('\x1b[32mConcept Validation Gate Passed: All 6 questions present.\x1b[0m');
}