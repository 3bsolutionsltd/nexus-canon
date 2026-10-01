import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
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

function requireString(value, field, label) {
  if (!value || typeof value[field] !== 'string' || value[field].trim().length === 0) {
    errors.push(`${label}: ${field} must be a non-empty string`);
  }
}

function requireDateTime(value, field, label) {
  if (typeof value?.[field] !== 'string' || Number.isNaN(Date.parse(value[field]))) {
    errors.push(`${label}: ${field} must be an ISO date-time string`);
  }
}

const workerSchemaPath = '04-blueprint/schemas/digital-worker.schema.json';
const executionSchemaPath = '04-blueprint/schemas/execution-record.schema.json';
readJson(workerSchemaPath);
readJson(executionSchemaPath);
readJson('04-blueprint/schemas/execution-record.example.json');
readJson('07-meta-layer/concept-lifecycle-registry.json');
const permissionSchema = readJson('04-blueprint/schemas/authorization-permissions.schema.json');
const permissionCatalog = readJson('04-blueprint/schemas/authorization-permissions.json');
const tokenRevocationRequestSchema = readJson('04-blueprint/schemas/token-revocation-request.schema.json');
const tokenRevocationSchema = readJson('04-blueprint/schemas/token-revocation.schema.json');
const assignmentRequestSchema = readJson('04-blueprint/schemas/authorization-assignment-request.schema.json');
const assignmentResponseSchema = readJson('04-blueprint/schemas/authorization-assignment-response.schema.json');
const assignmentErrorSchema = readJson('04-blueprint/schemas/authorization-assignment-error.schema.json');
const validAssignmentRequestFixture = readJson('04-blueprint/schemas/fixtures/authorization-assignment-request.valid.json');
const invalidAssignmentRequestFixture = readJson('04-blueprint/schemas/fixtures/authorization-assignment-request.invalid.json');
const validAssignmentResponseFixture = readJson('04-blueprint/schemas/fixtures/authorization-assignment-response.valid.json');
const invalidAssignmentResponseFixture = readJson('04-blueprint/schemas/fixtures/authorization-assignment-response.invalid.json');
const validAssignmentErrorFixture = readJson('04-blueprint/schemas/fixtures/authorization-assignment-error.valid.json');
const validRequestFixture = readJson('04-blueprint/schemas/fixtures/token-revocation-request.valid.json');
const invalidRequestFixture = readJson('04-blueprint/schemas/fixtures/token-revocation-request.invalid.json');
const validRecordFixture = readJson('04-blueprint/schemas/fixtures/token-revocation-record.valid.json');
const invalidRecordFixture = readJson('04-blueprint/schemas/fixtures/token-revocation-record.invalid.json');

if (permissionSchema && permissionSchema.title !== 'NexusAuthorizationPermissionCatalog') {
  errors.push('04-blueprint/schemas/authorization-permissions.schema.json: unexpected schema title');
}
if (permissionCatalog) {
  if (!Array.isArray(permissionCatalog.permissions) || permissionCatalog.permissions.length === 0) {
    errors.push('04-blueprint/schemas/authorization-permissions.json: permissions must be a non-empty array');
  } else {
    permissionCatalog.permissions.forEach((permission, index) => {
      requireFields(permission, ['id', 'description', 'scope', 'audit_required'], `authorization permission ${index}`);
    });
    ['nexus:dispatch', 'nexus:execution:read', 'nexus:token-revocation:admin'].forEach(permissionId => {
      if (!permissionCatalog.permissions.some(permission => permission.id === permissionId)) {
        errors.push(`04-blueprint/schemas/authorization-permissions.json: missing permission ${permissionId}`);
      }
    });
  }
  if (!Array.isArray(permissionCatalog.roles) || permissionCatalog.roles.length === 0) {
    errors.push('04-blueprint/schemas/authorization-permissions.json: roles must be a non-empty array');
  } else {
    const permissionIds = new Set(permissionCatalog.permissions?.map(permission => permission.id) || []);
    const roleIds = new Set();
    permissionCatalog.roles.forEach((role, index) => {
      requireFields(role, ['id', 'description', 'principal_types', 'scope', 'permissions', 'audit_required'], `authorization role ${index}`);
      if (roleIds.has(role.id)) {
        errors.push(`authorization role ${index}: duplicate role id ${role.id}`);
      }
      roleIds.add(role.id);
      if (!Array.isArray(role.principal_types) || role.principal_types.length === 0) {
        errors.push(`authorization role ${index}: principal_types must be a non-empty array`);
      }
      if (!Array.isArray(role.permissions) || role.permissions.length === 0) {
        errors.push(`authorization role ${index}: permissions must be a non-empty array`);
      } else {
        role.permissions.forEach(permissionId => {
          if (!permissionIds.has(permissionId)) {
            errors.push(`authorization role ${index}: unknown permission ${permissionId}`);
          }
        });
      }
    });
  }
}
if (tokenRevocationSchema) {
  ['token_id', 'revoked_at', 'revoked_by', 'reason'].forEach(field => {
    if (!tokenRevocationSchema.required || !tokenRevocationSchema.required.includes(field)) {
      errors.push(`04-blueprint/schemas/token-revocation.schema.json: missing required field ${field}`);
    }
  });
}
if (tokenRevocationRequestSchema) {
  ['token_id', 'reason'].forEach(field => {
    if (!tokenRevocationRequestSchema.required || !tokenRevocationRequestSchema.required.includes(field)) {
      errors.push(`04-blueprint/schemas/token-revocation-request.schema.json: missing required field ${field}`);
    }
  });
}
if (assignmentRequestSchema) {
  if (assignmentRequestSchema.title !== 'NexusAuthorizationAssignmentRequest') {
    errors.push('04-blueprint/schemas/authorization-assignment-request.schema.json: unexpected schema title');
  }
  ['subject', 'principal_type', 'tenant_id', 'canon_release', 'request_id'].forEach(field => {
    if (!assignmentRequestSchema.required?.includes(field)) {
      errors.push(`04-blueprint/schemas/authorization-assignment-request.schema.json: missing required field ${field}`);
    }
  });
}
if (assignmentResponseSchema) {
  if (assignmentResponseSchema.title !== 'NexusAuthorizationAssignmentResponse') {
    errors.push('04-blueprint/schemas/authorization-assignment-response.schema.json: unexpected schema title');
  }
  ['canon_release', 'evaluated_at', 'assignment_version', 'assignments'].forEach(field => {
    if (!assignmentResponseSchema.required?.includes(field)) {
      errors.push(`04-blueprint/schemas/authorization-assignment-response.schema.json: missing required field ${field}`);
    }
  });
}
if (validRequestFixture) {
  requireString(validRequestFixture, 'token_id', 'valid token revocation request fixture');
  requireString(validRequestFixture, 'reason', 'valid token revocation request fixture');
}
if (invalidRequestFixture && invalidRequestFixture.reason !== undefined) {
  errors.push('04-blueprint/schemas/fixtures/token-revocation-request.invalid.json: fixture must omit reason');
}
if (validRecordFixture) {
  ['token_id', 'revoked_by', 'reason'].forEach(field => requireString(validRecordFixture, field, 'valid token revocation record fixture'));
  ['revoked_at'].forEach(field => requireDateTime(validRecordFixture, field, 'valid token revocation record fixture'));
}
if (invalidRecordFixture && invalidRecordFixture.revoked_by !== undefined) {
  errors.push('04-blueprint/schemas/fixtures/token-revocation-record.invalid.json: fixture must omit revoked_by');
}
if (validAssignmentRequestFixture) {
  ['subject', 'principal_type', 'tenant_id', 'canon_release', 'request_id'].forEach(field => requireString(validAssignmentRequestFixture, field, 'valid authorization assignment request fixture'));
}
if (invalidAssignmentRequestFixture && invalidAssignmentRequestFixture.canon_release !== 'not-a-release') {
  errors.push('04-blueprint/schemas/fixtures/authorization-assignment-request.invalid.json: fixture must contain an invalid Canon release');
}
if (validAssignmentResponseFixture) {
  ['canon_release', 'evaluated_at', 'assignment_version'].forEach(field => requireString(validAssignmentResponseFixture, field, 'valid authorization assignment response fixture'));
  if (!Array.isArray(validAssignmentResponseFixture.assignments)) {
    errors.push('valid authorization assignment response fixture: assignments must be an array');
  }
}
if (assignmentErrorSchema) {
  if (assignmentErrorSchema.title !== 'NexusAuthorizationAssignmentError') {
    errors.push('04-blueprint/schemas/authorization-assignment-error.schema.json: unexpected schema title');
  }
  ['code', 'message', 'request_id'].forEach(field => {
    if (!assignmentErrorSchema.required?.includes(field)) {
      errors.push(`04-blueprint/schemas/authorization-assignment-error.schema.json: missing required field ${field}`);
    }
  });
}
if (invalidAssignmentResponseFixture && invalidAssignmentResponseFixture.assignments?.[0]?.unexpected !== true) {
  errors.push('04-blueprint/schemas/fixtures/authorization-assignment-response.invalid.json: fixture must contain an undeclared assignment field');
}
if (validAssignmentErrorFixture) {
  ['code', 'message', 'request_id'].forEach(field => requireString(validAssignmentErrorFixture, field, 'valid authorization assignment error fixture'));
  if (!['ASSIGNMENT_DENIED', 'PROVIDER_UNAVAILABLE', 'CONTRACT_INVALID'].includes(validAssignmentErrorFixture.code)) {
    errors.push('valid authorization assignment error fixture: code is not canonical');
  }
}

const coreOpenApi = fs.readFileSync(path.join(root, '04-blueprint/schemas/core-engines-openapi.yaml'), 'utf8');
const revocationPathStart = coreOpenApi.indexOf('  /v1/identity/token-revocations:');
const nextPathStart = coreOpenApi.indexOf('\n  /', revocationPathStart + 1);
const revocationContract = revocationPathStart >= 0
  ? coreOpenApi.slice(revocationPathStart, nextPathStart >= 0 ? nextPathStart : undefined)
  : '';
['nexus:token-revocation:admin', "'400'", "'401'", "'403'", "'422'", "'503'"].forEach(requiredText => {
  if (!revocationContract.includes(requiredText)) {
    errors.push(`04-blueprint/schemas/core-engines-openapi.yaml: token revocation contract missing ${requiredText}`);
  }
});
if (!revocationContract.includes("$ref: './token-revocation-request.schema.json'")) {
  errors.push('04-blueprint/schemas/core-engines-openapi.yaml: token revocation request schema is not referenced');
}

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

console.log('Canon conformance passed: JSON documents, authorization catalog, token-revocation contract, worker manifests, execution example, and 11-engine catalog are valid.');
