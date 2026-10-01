# Authorization Assignment Provider Contract

This contract defines the boundary between the Nexus runtime and an external provider of authorization assignment facts. The provider supplies assignments to Canon roles; it does not define permissions, role semantics, policy expressions, or authorization decisions.

## Authority

- Canon owns role identifiers, principal types, scopes, permissions, and audit requirements.
- The provider owns the authoritative assignment data for the requested subject and context.
- The runtime validates the provider response against the pinned Canon release, resolves the returned roles through the Canon catalog, and enforces the resulting permissions.
- A provider must not return permissions or role definitions that are absent from the pinned Canon release.

## Reference-model alignment

This contract operates across the following canonical layers:

- **Layer 4, Human Role:** identifies the accountable human authority for assignments involving human principals.
- **Layer 5, Digital Worker:** identifies the governed Digital Worker principal and its role boundary.
- **Layer 7, Governance and Trust:** applies role, permission, tenant, institution, audit, and fail-closed rules.
- **Layer 8, Nexus Platform Services:** is implemented by the Identity Engine and Security & Governance Engine through a runtime adapter.

## Operation

The first contract operation is `resolveAssignments`.

The runtime sends:

- `subject`: stable authenticated principal identifier.
- `principal_type`: `human` or `digital_worker`.
- `tenant_id`: verified tenant context.
- `institution_id`: optional verified institution context.
- `canon_release`: exact Canon release used by the runtime.
- `request_id`: correlation identifier for provider audit and troubleshooting.

The provider returns zero or more assignments. Each assignment contains a Canon `role_id`, the tenant context, an optional institution context, and provider audit metadata.

## Scope and matching

The provider must evaluate assignments within the supplied tenant and institution context. An institution-specific assignment is valid only when its `institution_id` matches the verified request context. A tenant-only assignment must not be widened into an institution-specific or global assignment by the runtime.

The runtime must reject assignments when:

- `canon_release` is not supported by the provider response;
- the role is not present in the pinned Canon catalog;
- the role does not permit the requested principal type;
- the assignment tenant does not match the request tenant;
- an institution-specific assignment does not match the verified institution context;
- the response contains duplicate or contradictory assignments.

## Failure semantics

Provider errors are classified as follows:

- `ASSIGNMENT_DENIED`: the provider completed evaluation and returned no applicable assignment.
- `PROVIDER_UNAVAILABLE`: the provider could not complete the evaluation.
- `CONTRACT_INVALID`: the provider response failed schema or Canon compatibility validation.

All three outcomes deny authorization. The runtime must fail closed and must not substitute an unverified request header, stale unbounded cache, or locally invented role meaning.

## Freshness and audit

Responses include `evaluated_at` and `assignment_version`. Caching is bounded by runtime policy and must not outlive the configured authorization freshness window. Provider requests and responses must carry the runtime `request_id`; the runtime remains responsible for authorization audit records.

## Compatibility

A provider must explicitly support the requested `canon_release`. Canon release compatibility is exact for the initial contract. Compatibility ranges may be introduced only through a later Canon contract revision with conformance rules.

This contract is transport-neutral. HTTP, mTLS, workload identity, service mesh, and vendor-specific protocols belong to runtime adapters and deployment contracts, not to this semantic contract.
