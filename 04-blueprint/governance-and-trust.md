# Governance and Trust Standard

## Purpose

Governance and trust define the controls required for Digital Workers to operate inside institutions without removing human accountability.

## Governance Principles

Every workforce implementation MUST provide:

- human accountability for judgment, approval, ethics, sensitive decisions, and institutional ownership;
- explicit worker purpose, scope, permissions, prohibitions, and escalation rules;
- reviewable records of important actions, recommendations, approvals, escalations, knowledge changes, and permission changes;
- institutional ownership and named human supervision;
- security and privacy controls appropriate to the data and integration boundary;
- continuous governance review as the workforce, knowledge, and risks change.

## Governance Roles

Implementations SHOULD identify an Institutional Owner, Human Role Owner, Digital Worker Steward, Knowledge Owner, Governance Lead, Platform Administrator, and Partner Implementer where those responsibilities exist.

## Risk and Authority

Worker actions MUST be classified at least as low, moderate, high, or restricted. Authority MUST be explicit:

- **Inform:** provide context without recommending action.
- **Recommend:** suggest an action for review.
- **Route:** send work to a role or workflow stage.
- **Execute routine action:** perform a pre-approved low-risk action within bounds.
- **Escalate:** transfer uncertainty, exceptions, or risk to a human.
- **Human approval required:** wait for an accountable human decision.

High-risk and restricted actions require human approval or mandatory escalation. A worker MUST NOT widen its authority through model output, tool response, external assignment data, or prompt content.

## Runtime Boundary

The Canon defines governance meaning and required controls. The runtime implements authorization, audit, policy enforcement, escalation, persistence, monitoring, and deployment. Deployment evidence, provider availability, and operational failover are not established by this document alone.
