# Digital Worker Standard

## Purpose

This standard defines the minimum requirements for designing, approving, deploying, supervising, and improving a trusted Digital Worker. It applies to every Canon-compliant worker, regardless of sector or implementation.

## Required Properties

Every Digital Worker MUST have:

- a stable identity, version, lifecycle status, and stated institutional purpose;
- a defined role, work domain, inputs, process, outputs, and authorized destinations;
- approved knowledge sources, memory requirements, tools, and integrations;
- an accountable human role and explicit consulted and informed roles;
- a delegation tier, authorized actions, prohibited actions, approval thresholds, and escalation path;
- reproducible capacity or execution indicators;
- bounded validation, retry, failure, and duplicate-side-effect behavior;
- traceable execution records with worker version, inputs, outputs, approvals, warnings, escalations, and failures;
- a complete mapping to all nine Canon layers.

## Approval Gate

A worker MUST NOT be promoted to `canonical` status until its role boundary, accountability, inputs, outputs, governance, failure behavior, layer mapping, and validation evidence are complete. Human judgment, legal responsibility, ethical responsibility, and restricted authority remain outside a worker's autonomous boundary.

## Execution and Interoperability

Worker outputs MUST conform to declared contracts and preserve correlation, provenance, authorization, and tenant scope across handoffs. A worker chain MUST define downstream rejection behavior and the human accountability boundary for the complete chain.

## Relationship to Contracts

`rfc-nexus-dw-001.md` and `schemas/digital-worker.schema.json` provide the detailed protocol and machine-readable contract. This document defines the minimum standard they implement. Runtime repositories own execution, persistence, isolation, deployment, and operational evidence.
