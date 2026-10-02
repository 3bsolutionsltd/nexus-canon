# Source-to-Canon Coverage Matrix

## Purpose

This matrix records how the 14 source documents in `D:\3BS\Digital Transformation Firm\3B Nexus Platform Blueprint\Nexus MD Files` are represented in the Nexus Canon.

A source document may be strategically important without becoming a one-to-one Canon file. The Canon is normative: it preserves decisions, boundaries, contracts, and standards, while historical discussion may be intentionally deferred as a standalone artifact.

## Statuses

- **Captured:** The material is represented by an explicit Canon artifact with no known material loss.
- **Partially captured:** The central intent is represented, but material operational detail remains absent or intentionally outside the current Canon scope.
- **Deferred intentionally:** The document is historical or explanatory; its normative decisions are captured elsewhere and the source is not treated as a separate binding standard.
- **Contradictory and requiring resolution:** The source and Canon make incompatible claims that must be resolved before the area is authoritative.

## Matrix

| Source document | Canon representation | Status | Review note |
|---|---|---|---|
| `3B Nexus Strategic Realignment.md` | Levels 0-7, `06-implementations/portfolio-reinterpretation.md`, partner and capacity standards | Partially captured | The category shift and portfolio direction are captured. Company operating structure, sequencing, and strategic recommendations remain guidance rather than Canon rules. |
| `3B Nexus - High-Level Progress Summary.md` | Levels 0-7 and the Canon evolution records | Deferred intentionally | This is historical reasoning and handoff context. Its durable decisions are represented in normative Canon artifacts; the conversation history is not itself binding. |
| `3B_Nexus_Agriculture_Workforce_Implementation_Brief_*.md` | `06-implementations/agriculture-farmconnect.md` | Partially captured | Worker roles and engine relationships are captured; detailed capacity indicators, adoption guidance, and implementation evidence remain open. |
| `3B_Nexus_Capacity_Measurement_Framework_*.md` | `05-dwtf/capacity-measurement.md` | Captured | The six measurement dimensions, assessment logic, outputs, governance boundary, and lifecycle relationship are canonicalized. |
| `3B_Nexus_Digital_Worker_Standard_*.md` | `04-blueprint/digital-worker-standard.md`, RFC-NEXUS-DW-001, worker schema | Captured | Minimum worker requirements are now explicit and linked to the machine-readable contract. |
| `3B_Nexus_Digital_Workforce_Manifesto_*.md` | `02-manifesto/platform-manifesto.md` | Captured | The category declaration, capacity axiom, human accountability, and workforce principles are represented. |
| `3B_Nexus_Digital_Workforce_Transformation_Framework_*.md` | `05-dwtf/transformation-framework.md` | Captured | The eight-stage lifecycle and governance checkpoints are represented. |
| `3B_Nexus_Education_Workforce_Implementation_Brief_*.md` | `06-implementations/education-amis.md` | Partially captured | Worker roster and delegation are captured; capacity indicators, onboarding, and sector implementation evidence remain open. |
| `3B_Nexus_Foundational_Ontology_*.md` | `01-ontology/canonical-definitions.md`, `concept-validation.md` | Captured | Core terms, relationships, boundaries, and validation questions are represented. |
| `3B_Nexus_Foundational_Philosophy_*.md` | `00-philosophy/capacity-axiom.md`, `foundational-beliefs.md` | Captured | The capacity thesis, institutional unit of change, human accountability, and workforce orientation are represented. |
| `3B_Nexus_Governance_and_Trust_Framework_*.md` | `04-blueprint/governance-and-trust.md`, authorization schemas, runtime governance tests | Captured | Governance roles, risk levels, decision authority, escalation, and audit expectations are now explicit; deployment evidence remains runtime-owned. |
| `3B_Nexus_Partner_and_Certification_Framework_*.md` | `06-implementations/partner-certification-framework.md` | Captured | Partner categories, certification levels, evidence requirements, and lifecycle controls are now explicit. |
| `3B_Nexus_Platform_Blueprint_*.md` | `04-blueprint/*`, schemas, OpenAPI, adjacent-infrastructure boundary | Partially captured | Core architecture and boundaries are captured. Cloud topology, managed infrastructure choices, and operational scale evidence remain intentionally runtime/deployment work. |
| `3B_Nexus_Transport_Workforce_Implementation_Brief_*.md` | `06-implementations/transport-transconnect.md` | Partially captured | Worker roster and engine relationships are captured; capacity indicators, onboarding, and sector implementation evidence remain open. |

## Resolution Notes

The source blueprint contains two engine vocabularies: the reusable 11-engine registry and supporting capabilities named Reasoning, Tool Registry, and Notification. The Canon resolves this by retaining one 11-engine registry and mapping those three names as supporting capabilities rather than additional canonical engines. See `04-blueprint/platform-engines.md`.

The Canon remains the normative source. Source documents remain valuable evidence and design rationale, but they do not override Canon contracts after release.
