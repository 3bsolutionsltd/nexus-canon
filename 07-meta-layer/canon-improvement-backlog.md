# Canon Improvement Backlog

This checklist tracks contract and governance work for the authorization assignment-provider improvement. A checked item has local conformance evidence; it is not a production-readiness claim for the entire platform.

## Authorization Assignment Provider Worklist

- [x] Define the provider boundary as assignment resolution, not a second permission or policy engine.
- [x] Define Canon authority, runtime authority, provider authority, and the Canon release compatibility rule.
- [x] Define `resolveAssignments` request semantics for subject, principal type, tenant, institution, Canon release, and request correlation.
- [x] Define assignment response semantics for Canon role IDs, tenant/institution context, evaluation time, and assignment version.
- [x] Define fail-closed classifications for assignment denial, provider unavailability, and contract-invalid responses.
- [x] Add the transport-neutral provider contract document.
- [x] Add request and response JSON Schemas.
- [x] Add valid and intentionally invalid request/response fixtures.
- [x] Extend Canon conformance validation to register the new schemas and fixtures.
- [x] Validate the contract against the Canon six validation questions and record the decision in `07-meta-layer/authorization-assignment-provider-validation.md`.
- [x] Prepare `CMP-20261001-01-authorization-assignment-provider.md` for Canon Evolution Protocol review.
- [x] Complete the scoped consistency audit in `07-meta-layer/authorization-assignment-provider-consistency-audit.md`.
- [x] Approve the contract through the Canon Evolution Protocol.
- [x] Incorporate the provider contract in the current Canon `1.2.0` working release; publication of the expanded Canon release is tracked by `CMP-20261002-01-canon-coverage-and-engine-registry.md`.
- [x] Pin the runtime to Canon `1.2.0` for the current released runtime baseline.
- [x] Add a runtime `AuthorizationAssignmentProvider` adapter boundary.
- [x] Adapt the existing memory authorization registry to the provider boundary.
- [x] Add runtime contract tests for valid assignments, empty assignments, unknown roles, tenant mismatch, institution mismatch, and principal mismatch.
- [x] Add runtime failure tests for provider timeout, unavailable provider, malformed response, unsupported Canon release, and bounded cache expiry.
- [ ] Add runtime audit and metrics evidence for provider outcomes without exposing provider credentials.
- [ ] Add an external provider conformance implementation or contract-test double.
- [ ] Validate the provider boundary with PostgreSQL-backed assignment persistence if durable assignments are introduced.
- [ ] Record deployment, authentication, rotation, failover, and operational evidence for a real provider.

Formal approval for the authorization assignment-provider contract is complete, and the local runtime adapter evidence is complete. The current runtime baseline consumes Canon `1.2.0`; publication of the expanded Canon change remains governed by `CMP-20261002-01-canon-coverage-and-engine-registry.md` and `07-meta-layer/canon-release-readiness-checklist.md`.

## Completed In This Increment

- [x] Add `AUTHENTICATION_REQUIRED` and `REVOCATION_UNAVAILABLE` to the canonical error vocabulary.
- [x] Document `400`, `401`, `403`, `422`, and `503` responses for token revocation.
- [x] Define the `nexus:dispatch`, `nexus:execution:read`, and `nexus:token-revocation:admin` permission catalog entries.
- [x] Define the initial Canon role-to-permission mappings and validate their permission references.
- [x] Define reusable token-revocation request and durable-record schemas.
- [x] Declare the global admin permission and audited-subject requirement on the OpenAPI operation.
- [x] Extend Canon conformance validation to cover the new schemas, permission catalog, and revocation operation.
- [x] Add schema-instance fixtures for successful and rejected revocation requests and records.
- [x] Validate OpenAPI contract compatibility in the runtime/CI pipeline without adding npm dependencies to Canon.
- [x] Run local Canon conformance and platform release validation.

## Required Before Production Consumption

- [x] Review and publish the approved Canon `1.2.0` baseline containing the authorization assignment-provider contract.
- [x] Update the runtime's pinned Canon release to the published `1.2.0` baseline.

## Future Canon Contracts

- [ ] Define distributed revocation lifecycle, retention, cleanup ownership, and recovery semantics.
- [x] Define an external authorization-provider contract and provider outage/fail-closed behavior.
- [ ] Define revocation status retrieval and administrative audit-query contracts if those capabilities are required.
- [ ] Define deployment, ingress, TLS, scaling, and managed worker-sandbox conformance requirements when implementation evidence exists.

Distributed lifecycle, provider, and deployment items remain unchecked until the runtime has corresponding implementation, tests, and operational evidence.

Canon remains dependency-free: local conformance uses `node .github/scripts/validate-canon.js`; executable OpenAPI compatibility tooling belongs in the consuming runtime or CI boundary.
