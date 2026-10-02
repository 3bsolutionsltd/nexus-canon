# Canon Mutation Proposal

**CMP Number:** CMP-20261002-01  
**Title:** Canon coverage completion and engine-registry resolution  
**Proposed By:** 3B Nexus architecture and platform workstream  
**Date:** 2026-10-02  
**Target Level(s):** Level 4 Blueprint, Level 5 DWTF, Level 6 Standards and Governance, Level 7 Meta-Layer  
**Proposed State:** Proposed  
**Current Canon Release:** 1.2.0  
**Proposed Release:** 1.3.0  

## 1. Justification and Evolution Trigger

This proposal addresses a structural contradiction and formal coverage gap identified during a comparison of the Nexus Canon with the 14-document source blueprint corpus.

The source corpus contains two overlapping platform vocabularies:

- an 11-engine reusable platform registry; and
- separate names for Reasoning Engine, Tool Registry, and Notification Service.

The Canon also represented the central ideas of Capacity Measurement, Digital Worker standards, Governance and Trust, and Partner Certification without making each framework an explicit, reviewable Canon artifact. This creates ambiguity for runtime implementation, release review, and future conformance work.

The applicable Canon evolution trigger is:

- [ ] Real operational limitation observed in production field deployment
- [ ] New capacity concept that cannot be expressed within the existing ontology
- [x] Structural contradiction identified between canonical layers

This proposal resolves the ambiguity without creating additional platform engines or moving runtime implementation into the Canon repository.

## 2. Proposed Changes

### 2.1 Source-to-Canon coverage

Add a formal coverage matrix for all 14 source documents. Each source is assigned one of four statuses:

- **Captured**
- **Partially captured**
- **Deferred intentionally**
- **Contradictory and requiring resolution**

The matrix records where the source is represented and identifies material that remains outside current Canon scope.

### 2.2 Explicit Canon standards

Promote the following frameworks into explicit Canon artifacts:

1. `05-dwtf/capacity-measurement.md`
2. `04-blueprint/digital-worker-standard.md`
3. `04-blueprint/governance-and-trust.md`
4. `06-implementations/partner-certification-framework.md`

Each artifact defines normative requirements and preserves the Canon/runtime boundary. Runtime implementation, deployment evidence, credentials, provider operations, and managed-service claims remain owned by `nexus-platform` or the deployment environment.

### 2.3 Engine-registry resolution

Retain the following 11 canonical engines as the sole authoritative registry:

1. Identity Engine
2. Agent Runtime
3. Orchestration Engine
4. Knowledge Engine
5. Memory Engine
6. Workflow Engine
7. Decision Engine
8. Communication Engine
9. Integration Fabric
10. Analytics Engine
11. Security & Governance Engine

Normalize the legacy supporting capability names as follows:

| Legacy or supporting capability | Canonical owner |
|---|---|
| Reasoning Engine | Agent Runtime; Decision Engine where deterministic policy evaluation applies |
| Tool Registry | Integration Fabric and Security & Governance Engine |
| Notification Service | Communication Engine |

These supporting capabilities are not additional canonical engines. Implementations may use the legacy names internally, but Canon documentation and cross-service contracts should use the 11 canonical names.

### 2.4 Documentation alignment

Align the following Canon documents with the resolved registry and new standards:

- `README.md`
- `04-blueprint/core-platform-services.md`
- `04-blueprint/platform-engines.md`
- `04-blueprint/technical-blueprint.md`
- `06-implementations/education-amis.md`
- `07-meta-layer/source-to-canon-coverage-matrix.md`

After Canon approval, align the runtime readiness documents:

- `nexus-platform/docs/production-readiness-roadmap.md`
- `nexus-platform/docs/production-readiness-checklist.md`
- `nexus-platform/docs/next-session-handoff.md`

Runtime readiness documents must describe tool registration as an Integration Fabric and Security & Governance responsibility, and notification/escalation as a Communication Engine responsibility.

## 3. Files Changed or Required for Release

### Canon files

- `07-meta-layer/CMP-20261002-01-canon-coverage-and-engine-registry.md`
- `07-meta-layer/source-to-canon-coverage-matrix.md`
- `07-meta-layer/canon-release-readiness-checklist.md`
- `05-dwtf/capacity-measurement.md`
- `04-blueprint/digital-worker-standard.md`
- `04-blueprint/governance-and-trust.md`
- `06-implementations/partner-certification-framework.md`
- `04-blueprint/core-platform-services.md`
- `04-blueprint/platform-engines.md`
- `04-blueprint/technical-blueprint.md`
- `06-implementations/education-amis.md`
- `README.md`
- `06-implementations/workers/digital-registrar.json`

The Digital Registrar manifest is the current Canon release source consumed by the runtime. Its version must remain `1.2.0` until this proposal is approved and the `1.3.0` release is published.

### Runtime files after Canon publication

- `nexus-platform/docker-compose.yml`
- `nexus-platform/.github/workflows/runtime-ci.yml`
- `nexus-platform/test/authorization.test.js`
- `nexus-platform/test/engines.test.js`
- `nexus-platform/docs/production-readiness-roadmap.md`
- `nexus-platform/docs/production-readiness-checklist.md`
- `nexus-platform/docs/next-session-handoff.md`
- the deployment Secret or environment configuration supplying `NEXUS_CANON_RELEASE`

`src/canon-release.js`, `src/registrar.js`, and `scripts/release-check.js` consume the release dynamically and should not require a version-specific code change.

## 4. Evaluation Against the Six Validation Questions

### 1. Is it genuinely new?

Yes. The individual ideas exist in the source corpus, but the formal coverage matrix, explicit standards, and normalized engine crosswalk do not yet exist as one authoritative Canon arrangement.

### 2. Why is it necessary?

Without this change, runtime teams can interpret the engine registry differently, implement duplicate capabilities, or treat historical source terminology as a competing contract. The missing explicit standards also make conformance and release review incomplete.

### 3. How does it relate to every other concept in the Canon?

The change reinforces the existing hierarchy:

- Capacity Measurement operationalizes the capacity axiom and feeds the DWTF.
- The Digital Worker Standard constrains worker identity, role, accountability, delegation, and execution contracts.
- Governance and Trust defines authority, escalation, audit, and human accountability.
- Partner Certification governs external adoption of the Canon.
- The engine crosswalk aligns the Level 4 blueprint with the runtime implementation boundary.
- The coverage matrix records how source evidence is preserved without overriding the Canon.

### 4. Will it still make sense in twenty years?

Yes. The change is based on durable distinctions between institutional capacity, governed work units, platform capabilities, authority, accountability, and source evidence. It does not depend on a specific cloud provider, model vendor, database, or transport protocol.

### 5. Can it be taught?

Yes. A new architect can identify the authoritative 11-engine list, locate each promoted standard, understand the supporting-capability crosswalk, and trace every source document through the coverage matrix.

### 6. Does it change operational behavior?

Yes. Runtime and implementation planning must stop treating Tool Registry and Notification as standalone engines. Worker, governance, partner, and capacity decisions must also be evaluated against the newly explicit standards.

## 5. Downstream Impact Analysis

- **Affected Sector Implementations:** Agriculture, Education, Faith, SME, and Transport reference implementations; no sector behavior is changed by this proposal.
- **Affected Core Engines:** All Level 4 documentation is aligned; the existing 11-engine runtime boundary is preserved.
- **Affected Runtime Contracts:** Canon release compatibility and documentation references. No new runtime API is introduced by this proposal.
- **Backward Compatibility Risk:** Low. The change resolves terminology and formalizes existing source concepts; it does not remove a canonical engine or invalidate an existing worker schema.
- **Migration Script Required:** No.
- **Runtime Deployment Impact:** The runtime must update its Canon release pin only after publication of the approved release.
- **Security Impact:** Positive clarification. Tool authority remains governed by Integration Fabric and Security & Governance; notification remains subject to Communication Engine controls.

## 6. Validation and Approval Evidence

Before approval:

- [x] Review the coverage matrix against all 14 source documents. The matrix contains 14 source rows, and every row uses one of the four declared statuses.
- [x] Review the four promoted standards. Each file contains a purpose, normative requirements, and an explicit Canon/runtime boundary.
- [x] Run the Canon consistency audit in `07-meta-layer/consistency-audit-checklist.md`; see `07-meta-layer/CMP-20261002-01-consistency-audit.md`.
- [x] Confirm `core-platform-services.md` contains exactly 11 engine definitions.
- [x] Confirm `platform-engines.md` uses the same 11 canonical names.
- [x] Review the Canon diff for credentials, deployment claims, accidental source copying, and stale engine terminology. No credentials or deployment claims were found; legacy engine names remain only in the documented crosswalk and proposal rationale.
- [x] Run `node .github/scripts/validate-canon.js`. Result: Canon conformance passed with exit code 0.
- [ ] Record architecture approval and the approved release version.

### Validation report

| Evidence area | Result | Finding |
|---|---|---|
| Coverage matrix | PASS | 14 source rows are present and use the declared status vocabulary. |
| Promoted standards | PASS | Capacity Measurement, Digital Worker, Governance and Trust, and Partner Certification are explicit artifacts with normative scope and runtime boundaries. |
| Engine registry | PASS | Both engine documents contain the same 11 canonical engine headings. |
| Canon diff hygiene | PASS | No credentials, accidental source-copying, or undocumented deployment claims were found in the change set. |
| Canon conformance | PASS | `node .github/scripts/validate-canon.js` passed; JSON, schemas, fixtures, worker manifests, execution example, authorization artifacts, and the 11-engine catalog are valid. |
| Consistency audit | PASS for this CMP | The scoped audit is recorded in `07-meta-layer/CMP-20261002-01-consistency-audit.md`. Rule 1 and Rule 4 are explicitly scoped: framework names are artifact classes, and no API schema or prompt was changed. Canon-wide traceability remains a separate baseline task. |
| Runtime terminology synchronization | PASS | Readiness documents now assign tool registration to Integration Fabric and Security & Governance, and notification/escalation to Communication Engine. |
| Architecture approval and release | PENDING | No approval, final version decision, or published `1.3.0` release exists yet. |

### Approval blockers

1. Execute and record the Canon consistency audit, including the Rule 1 and Rule 4 interpretation described above.
2. Replace the stale runtime readiness references with Integration Fabric/Security & Governance tool registration and Communication Engine notification/escalation ownership.
3. Obtain architecture approval for the mutation and confirm whether the approved release is `1.3.0`.
4. Publish the approved Canon release before changing any runtime `NEXUS_CANON_RELEASE` pin.

After approval:

- [ ] Update `06-implementations/workers/digital-registrar.json` to the approved release version.
- [ ] Publish or tag the approved Canon release.
- [ ] Update the runtime `NEXUS_CANON_RELEASE` pin.
- [ ] Run runtime syntax, unit, contract, PostgreSQL, certification, release, and dependency checks.
- [ ] Update runtime readiness documentation with verified evidence only.

## 7. Release Decision

The recommended release classification is a **minor release**, because the change adds multiple explicit standards and formal Canon governance artifacts. The recommended target is `1.3.0`, subject to architecture approval.

No runtime repository may claim compatibility with the expanded Canon until the approved release is published and the runtime is pinned to that published version.

## 8. Approval Record

- **Architecture decision:** Approved
- **Approved Canon release:** 1.3.0
- **Approved by:** Stephen Omwony / NEXUS FOUNDER 
- **Approval date:** 2026-10-02  
- **Published tag or commit:** `6ccb0da` (pushed to `origin/main`)
- **Runtime pin updated:** Confirmed at `1.3.0`; verified by the runtime release check.
