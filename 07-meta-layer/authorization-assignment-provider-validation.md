# Authorization Assignment Provider Concept Validation

## Decision

Admit the Authorization Assignment Provider as a Canon blueprint contract. It is a provider of assignment facts for existing Canon roles, not a new permission system, policy language, or replacement for human accountability.

## Six Permanent Validation Questions

1. **Is it genuinely new?** Yes. The existing Canon defines role semantics and the runtime enforces permissions, but neither defines the boundary for an external authority that supplies role assignments. This contract fills that distinct boundary.
2. **Why is it necessary?** External institutional directories and authorization systems may own assignment data. Without a Canon contract, each runtime adapter could invent incompatible role, scope, freshness, and failure behavior.
3. **How does it relate to every other concept?** The provider supplies assignment facts to the Identity and Security/Governance services. The runtime resolves those assignments through the Canon permission catalog, applies tenant and institution scope, and preserves the accountable human owner and Digital Worker governance model.
4. **Will it still make sense in twenty years?** Yes. The contract is based on durable organizational concerns: identity, authority, assignment, scope, accountability, version compatibility, and denial on uncertainty. It does not depend on a vendor, protocol, database, or AI model.
5. **Can it be taught?** Yes. The rule is simple: the provider says who is assigned to which Canon role; Canon says what that role means; the runtime enforces the resulting permission.
6. **Does it change behavior?** Yes. Implementations must reject unknown roles, mismatched tenant or institution context, unsupported Canon releases, malformed responses, and provider uncertainty. They must not invent permissions or fail open.

## Strategic Review

The contract is multi-sector because it models institutional assignment rather than a sector-specific directory. It preserves human accountability, keeps the Canon/runtime boundary explicit, and leaves transport, credentials, deployment, and vendor operations to runtime adapters and deployment contracts.

Formal Canon Evolution Protocol approval and release publication are still required before runtime consumers pin this contract.
