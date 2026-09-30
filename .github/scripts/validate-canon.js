const fs = require('fs');
const path = require('path');

const root = process.cwd();
const errors = [];

function readJson(relativePath) {
  const absolutePath = path.join(root, relativePath);
  try {
    const content = fs.readFileSync(absolutePath, 'utf8').replace(/^\uFEFF/, '').trim();
    return JSON.parse(content);
  } catch (error) {
    errors.push(`${relativePath}: invalid JSON (${error.message})`);
    return null;
  }
}

function requireFields(value, fields, label) {
  if (!value || typeof value !== 'object') {
    errors.push(`${label}: expected an object`);
    return;
  }
  fields.forEach(field => {
    if (!(field in value)) {
      errors.push(`${label}: missing required field ${field}`);
    }
  });
}

const workerSchemaPath = '04-blueprint/schemas/digital-worker.schema.json';
const executionSchemaPath = '04-blueprint/schemas/execution-record.schema.json';
readJson(workerSchemaPath);
readJson(executionSchemaPath);
readJson('04-blueprint/schemas/execution-record.example.json');
readJson('07-meta-layer/concept-lifecycle-registry.json');

const workerDirectory = path.join(root, '06-implementations', 'workers');
if (!fs.existsSync(workerDirectory)) {
  errors.push('06-implementations/workers: directory is missing');
} else {
  const workerFiles = fs.readdirSync(workerDirectory).filter(file => file.endsWith('.json'));
  if (workerFiles.length === 0) {
    errors.push('06-implementations/workers: no worker manifests found');
  }
  workerFiles.forEach(file => {
    const relativePath = path.join('06-implementations/workers', file);
    const worker = readJson(relativePath);
    requireFields(worker, ['id', 'name', 'version', 'status', 'role', 'inputs', 'process', 'outputs', 'kpis', 'accountability', 'delegation', 'on_failure', 'layer_mapping'], relativePath);
    if (worker && worker.layer_mapping) {
      ['L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8', 'L9'].forEach(layer => {
        if (!worker.layer_mapping[layer]) {
          errors.push(`${relativePath}: missing canonical layer ${layer}`);
        }
      });
    }
    if (worker && worker.delegation && (!Number.isInteger(worker.delegation.tier) || worker.delegation.tier < 1 || worker.delegation.tier > 4)) {
      errors.push(`${relativePath}: delegation.tier must be an integer from 1 to 4`);
    }
    if (worker && worker.status === 'canonical' && worker.version === '0.0.0') {
      errors.push(`${relativePath}: canonical workers must have a released version`);
    }
  });
}

const engineCatalog = fs.readFileSync(path.join(root, '04-blueprint/core-platform-services.md'), 'utf8');
const engineHeadings = engineCatalog.match(/^### 2\.\d+\. /gm) || [];
if (engineHeadings.length !== 11) {
  errors.push(`04-blueprint/core-platform-services.md: expected 11 engine definitions, found ${engineHeadings.length}`);
}

if (errors.length > 0) {
  console.error('Canon conformance failed:');
  errors.forEach(error => console.error(`- ${error}`));
  process.exit(1);
}

console.log('Canon conformance passed: JSON documents, worker manifests, execution example, and 11-engine catalog are valid.');
