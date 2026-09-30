# Platform Implementation Boundary

## Purpose

The Nexus Canon is the versioned source of truth for platform behavior and conformance. It is not the deployable implementation of the platform.

## Keep in the Canon Repository

- ontology, principles, reference architecture, and transformation methodology;
- platform-engine definitions and ownership boundaries;
- OpenAPI contracts and JSON Schemas;
- Digital Worker manifests and representative execution fixtures;
- conformance validators and governance workflows;
- sector reference implementations as architectural specifications.

## Keep in the Runtime Repository

The runtime repository consumes a pinned Canon release and implements:

1. Identity Engine and tenant isolation.
2. Agent Runtime and worker execution sandbox.
3. Orchestration Engine and task routing.
4. Knowledge Engine and governed retrieval.
5. Memory Engine and retention policies.
6. Workflow Engine and state transitions.
7. Decision Engine and deterministic rules.
8. Communication Engine and channel adapters.
9. Integration Fabric and external-system adapters.
10. Analytics Engine and capacity telemetry.
11. Security & Governance Engine and enforcement interceptors.

The runtime also owns deployment manifests, secrets configuration, database migrations, observability, operational runbooks, performance tests, and end-to-end tests.

## Contract-First Workflow

1. Change or add the contract in this repository.
2. Run Canon conformance checks.
3. Tag a Canon release.
4. Update the runtime repository to that pinned release.
5. Implement the engine or adapter behind the contract.
6. Run unit, integration, contract, and end-to-end tests in the runtime repository.
7. Submit runtime evidence and any required Canon mutation proposal for review.

## First Runtime Slice

The first production slice should implement the Digital Registrar manifest at `06-implementations/workers/digital-registrar.json` with:

- identity and tenant authorization;
- orchestration dispatch;
- academic-policy knowledge retrieval;
- enrollment workflow execution;
- human escalation;
- immutable execution records;
- an API-level end-to-end test covering completion, escalation, rejection, and retry behavior.