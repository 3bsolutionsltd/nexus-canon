# Canon Improvement Backlog

This checklist tracks contract and governance work for the token-revocation administration slice. A checked item has local conformance evidence; it is not a production-readiness claim for the entire platform.

## Completed In This Increment

- [x] Add `AUTHENTICATION_REQUIRED` and `REVOCATION_UNAVAILABLE` to the canonical error vocabulary.
- [x] Document `400`, `401`, `403`, `422`, and `503` responses for token revocation.
- [x] Define the `nexus:dispatch`, `nexus:execution:read`, and `nexus:token-revocation:admin` permission catalog entries.
- [x] Define reusable token-revocation request and durable-record schemas.
- [x] Declare the global admin permission and audited-subject requirement on the OpenAPI operation.
- [x] Extend Canon conformance validation to cover the new schemas, permission catalog, and revocation operation.
- [x] Run local Canon conformance and platform release validation.

## Required Before Production Consumption

- [ ] Review and publish a Canon release containing these contract changes.
- [ ] Update the runtime's pinned Canon release after publication.
- [ ] Add a standards-compliant OpenAPI parser/validator to replace text-based route checks.
- [ ] Add schema-instance validation fixtures for successful and rejected revocation requests and records.

## Future Canon Contracts

- [ ] Define distributed revocation lifecycle, retention, cleanup ownership, and recovery semantics.
- [ ] Define an external authorization-provider contract and provider outage/fail-closed behavior.
- [ ] Define revocation status retrieval and administrative audit-query contracts if those capabilities are required.
- [ ] Define deployment, ingress, TLS, scaling, and managed worker-sandbox conformance requirements when implementation evidence exists.

Distributed lifecycle, provider, and deployment items remain unchecked until the runtime has corresponding implementation, tests, and operational evidence.
