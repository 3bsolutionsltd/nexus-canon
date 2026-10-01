# Canon Mutation Proposal (CMP)

**CMP Number:** CMP-20261001-01  
**Proposed By:** Nexus Platform production-readiness work  
**Target Level(s):** Level 4 Platform Blueprint, Level 7 Canon Meta-Layer  
**Proposed State:** Proposed  

## 1. Justification & Evolution Trigger

- [ ] Real operational limitation observed in production field deployment
- [ ] New capacity concept that cannot be expressed within existing ontology
- [x] Structural contradiction identified between canonical layers

The runtime needs a governed external assignment boundary, but the Canon currently defines role and permission meaning without defining how an external institutional authority may supply role assignments. Implementations could otherwise invent incompatible provider semantics, freshness behavior, scope handling, or outage behavior.

## 2. Proposed Changes

Add:

- `04-blueprint/authorization-assignment-provider.md`
- `04-blueprint/schemas/authorization-assignment-request.schema.json`
- `04-blueprint/schemas/authorization-assignment-response.schema.json`
- `04-blueprint/schemas/authorization-assignment-error.schema.json`
- Assignment request, response, and error conformance fixtures.
- Canon conformance checks for the new artifacts.
- `07-meta-layer/authorization-assignment-provider-validation.md`.
- `07-meta-layer/authorization-assignment-provider-consistency-audit.md`.

The contract defines `resolveAssignments`. Providers return assignment facts for existing Canon roles. They do not define permissions, role semantics, policy expressions, or authorization decisions. The runtime validates assignments against the pinned Canon release and fails closed for denial, provider unavailability, contract-invalid responses, scope mismatch, and unsupported releases.

## 3. Evaluation Against The 6 Validation Questions

1. **Is it genuinely new?** Yes. It defines the external assignment authority boundary, which is distinct from role semantics and runtime enforcement.
2. **Why is it necessary?** External institutional directories may own assignment data; without this contract, runtime adapters would diverge.
3. **How does it relate to every other concept?** It feeds Identity and Security/Governance services, while Canon remains authoritative for role meaning and the runtime preserves tenant, institution, and human-accountability rules.
4. **Will it still make sense in twenty years?** Yes. It is based on durable concepts of authority, assignment, scope, accountability, compatibility, and denial under uncertainty.
5. **Can it be taught?** Yes: the provider says who has a Canon role, Canon says what the role means, and the runtime enforces it.
6. **Does it change behavior?** Yes. Unknown roles, mismatched scope, malformed responses, unsupported releases, and provider uncertainty must fail closed.

## 4. Downstream Impact Analysis

- **Affected Sector Implementations:** None directly; all sectors may consume the contract through shared runtime services.
- **Affected Core Engines:** Identity Engine and Security/Governance Engine.
- **Backward Compatibility Risk:** Low. Existing explicit permissions and local registries remain valid.
- **Migration Script Required:** No for the Canon artifacts. A runtime migration is only required if a durable external assignment store is introduced.

## 5. Review Gate

Formal Canon Evolution Protocol approval is required before publishing a release and before the runtime pins this contract. Transport, provider credentials, deployment, caching implementation, and operational failover remain runtime or deployment concerns.

## 6. Approval Record

**Decision:** Approved  
**State transition:** Validated  
**Approving authority:** Nexus Architecture Board  
**Approved by:** Stephen Omwony / NEXUS FOUNDER 
**Decision date:** 2026-10-01  
**Scope:** Authorization Assignment Provider contract  
**Conditions:**
- Publish as Canon 1.2.0.
- Runtime must consume Canon role semantics without inventing permissions.
- External provider deployment evidence remains a separate readiness gate.

**Evidence:**
- authorization-assignment-provider-validation.md
- authorization-assignment-provider-consistency-audit.md
- Canon conformance validation