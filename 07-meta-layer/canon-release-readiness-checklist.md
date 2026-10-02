# Canon Release Readiness Checklist

## Purpose

Use this checklist before resuming implementation work in `nexus-platform` after a Canon change. It turns the Canon mutation, release, runtime pinning, and readiness-document updates into one traceable gate.

The Canon remains the contract and governance source of truth. The runtime must not implement a new contract against an unpublished or ambiguous Canon state.

## Current Change Set

This gate covers:

- the source-to-Canon coverage matrix for all 14 source documents;
- explicit Capacity Measurement, Digital Worker, Governance and Trust, and Partner Certification standards;
- resolution of the 11-engine registry;
- classification of Reasoning, Tool Registry, and Notification as supporting capabilities owned by canonical engines;
- synchronization of runtime readiness documentation with the resolved taxonomy.

## Gate Checklist

### Gate 1: Canon content completeness

- [ ] Review [source-to-canon-coverage-matrix.md](source-to-canon-coverage-matrix.md) against all 14 source documents.
- [ ] Confirm every source row has one of the four allowed statuses: Captured, Partially captured, Deferred intentionally, or Contradictory and requiring resolution.
- [ ] Confirm all four promoted standards are linked from [README.md](../README.md).
- [ ] Confirm each promoted standard states its purpose, normative requirements, and Canon/runtime boundary.
- [ ] Confirm no runtime implementation details, credentials, deployment claims, or managed-service claims were added to Canon standards.

Primary files:

- `07-meta-layer/source-to-canon-coverage-matrix.md`
- `05-dwtf/capacity-measurement.md`
- `04-blueprint/digital-worker-standard.md`
- `04-blueprint/governance-and-trust.md`
- `06-implementations/partner-certification-framework.md`
- `README.md`

### Gate 2: Engine registry resolution

- [ ] Confirm `04-blueprint/core-platform-services.md` remains the authoritative list of exactly 11 engines.
- [ ] Confirm `04-blueprint/platform-engines.md` describes the same 11 names.
- [ ] Confirm the supporting-capability crosswalk remains explicit:
  - Reasoning Engine -> Agent Runtime and, where applicable, Decision Engine.
  - Tool Registry -> Integration Fabric and Security & Governance Engine.
  - Notification Service -> Communication Engine.
- [ ] Search the Canon and runtime readiness documents for standalone claims that Tool Registry or Notification are additional engines.
- [ ] Update implementation references to use canonical engine names while retaining legacy terms only in the crosswalk.

Primary files:

- `04-blueprint/core-platform-services.md`
- `04-blueprint/platform-engines.md`
- `04-blueprint/technical-blueprint.md`
- `06-implementations/education-amis.md`
- `nexus-platform/docs/production-readiness-roadmap.md`
- `nexus-platform/docs/production-readiness-checklist.md`
- `nexus-platform/docs/next-session-handoff.md`

### Gate 3: Canon evolution and release decision

- [ ] Attach or reference the applicable mutation proposal for the promoted standards and registry resolution.
- [ ] Complete the six Canon validation questions for each new concept or standard.
- [ ] Run the [Canon consistency audit](consistency-audit-checklist.md).
- [ ] Decide whether the change is a minor release or a patch release. The current recommendation is a minor release because multiple explicit standards were added; record the approved version rather than assuming it.
- [ ] Update release references only after approval. The previous runtime pin is `1.2.0`; do not silently reuse it for the expanded Canon.
- [ ] Publish or tag the approved Canon release before changing the runtime pin.

Primary files:

- `07-meta-layer/mutation-proposal-template.md`
- `07-meta-layer/meta-layer-framework.md`
- `07-meta-layer/concept-lifecycle-registry.json`
- `07-meta-layer/canon-improvement-backlog.md`
- `04-blueprint/implementation-boundary.md`

### Gate 4: Canon validation

Run from `C:\Users\DELL\nexus-canon`:

```powershell
node .github/scripts/validate-canon.js
```

- [ ] JSON documents, schemas, fixtures, worker manifests, execution examples, authorization artifacts, and the 11-engine catalog pass.
- [ ] Review the diff for accidental source-copying, stale engine names, credentials, or deployment claims.
- [ ] Confirm the validation result is recorded as local Canon evidence only.

### Gate 5: Runtime pin and readiness synchronization

After the Canon release is approved and published:

- [ ] Update `NEXUS_CANON_RELEASE` expectations in runtime configuration and tests.
- [ ] Update runtime, Compose, CI, Kubernetes, and release-check references to the approved Canon version.
- [ ] Update the assignment-provider fixtures and contract tests if the release identifier is asserted.
- [ ] Replace stale readiness items that list Tool Registry and Notification as standalone engines.
- [ ] Preserve all limitations: local adapter evidence is not deployed provider evidence; local vector composition is not managed ANN evidence; local lease behavior is not distributed failover evidence.

Primary runtime files to inspect:

- `nexus-platform/package.json`
- `nexus-platform/src/registrar.js`
- `nexus-platform/src/authorization-assignment-provider.js`
- `nexus-platform/src/canon-loader.js`
- `nexus-platform/test/authorization.test.js`
- `nexus-platform/test/release-check.test.js`
- `nexus-platform/docs/production-readiness-roadmap.md`
- `nexus-platform/docs/production-readiness-checklist.md`
- `nexus-platform/docs/next-session-handoff.md`
- Compose, CI, and Kubernetes files containing `NEXUS_CANON_RELEASE`

### Gate 6: Resume implementation work

Only after Gates 1-5 pass:

- [ ] Read the first unchecked item in the runtime roadmap.
- [ ] Select one concrete implementation or deployment-evidence slice.
- [ ] Read the owning runtime module, neighboring tests, and relevant Canon contract.
- [ ] State a falsifiable hypothesis and focused check before editing.
- [ ] Implement the smallest complete runtime increment.
- [ ] Run focused tests immediately after the first edit.
- [ ] Run the applicable full validation set and update runtime readiness evidence.

## Recommended Runtime Resumption Order

1. Exercise the external authorization assignment provider in a deployed environment.
2. Define and verify distributed token-revocation ownership, monitoring, failover, and retention operations.
3. Connect Knowledge retrieval to a managed vector database and prove concrete ANN deployment.
4. Exercise the Kubernetes profile in a target cluster and prove managed worker sandbox isolation.

The resolved engine taxonomy does not create a new standalone Tool Registry or Notification implementation track. Tool registration belongs to Integration Fabric and Security & Governance; notification and escalation delivery belong to Communication Engine.

## Exit Criteria

Canon work is ready to hand back to runtime implementation when:

- the coverage matrix and promoted standards are reviewed;
- the 11-engine registry has one authoritative vocabulary;
- the mutation and six-question review are complete;
- the approved Canon release is published;
- the runtime is pinned to that release;
- readiness documents no longer contradict the Canon;
- `node .github/scripts/validate-canon.js` passes; and
- the next runtime slice has a named contract, owning module, focused test, and evidence target.

Until these criteria pass, runtime work may inspect the Canon but should not claim compatibility with the expanded Canon release.
