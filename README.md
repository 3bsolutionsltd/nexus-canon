# 3B Nexus Canon of Truth (NCoT)

This repository serves as the single, version-controlled source of truth governing the philosophy, ontology, reference architecture, platform blueprint, and sector implementations of the **3B Nexus Intelligent Digital Workforce Platform**[cite: 1, 2, 3, 5].

It is designed to be consumed directly by human architects, developer environments (via Git Submodules), and AI reasoning agents (via IDE rules and context injection) to ensure long-term architectural consistency and prevent concept drift across sessions and implementations[cite: 1, 2, 3, 5].

---

## 🏛️ Foundational Premise

> **Organizations do not need more software. They need more capacity[cite: 1, 4, 5].**

Software, AI models, workflows, and integrations are tools through which institutional capacity is delivered[cite: 1, 4, 5]. Institutional capacity is the ability of an organization to perform work reliably, coordinate people and processes, preserve knowledge, make decisions, communicate, and deliver outcomes under human accountability[cite: 1, 3, 5].

---

## 📚 Knowledge Hierarchy (Levels 0–7)

The Canon follows a strict hierarchical knowledge framework[cite: 3, 5, 7, 13]:

| Level | Domain | Scope & Purpose |
| :--- | :--- | :--- |
| **Level 0** | **Foundational Philosophy** | Purpose, capacity axiom, beliefs, category creation principles[cite: 1, 3, 5, 7, 13]. |
| **Level 1** | **Foundational Ontology** | Authoritative vocabulary, terms, definitions, relationships, and validation rules[cite: 3, 7, 13]. |
| **Level 2** | **Platform Manifesto** | Public-facing declaration of category beliefs and workforce-centric direction[cite: 3, 4, 5, 7, 13]. |
| **Level 3** | **Reference Model** | The 9-Layer Workforce Architecture mapping outcomes to workforce composition[cite: 3, 5, 7, 13]. |
| **Level 4** | **Platform Blueprint** | Technical architecture: 11 Core Platform Services & adjacent infrastructure isolation[cite: 2, 3, 5, 7, 8, 13, 14]. |
| **Level 5** | **Transformation Framework** | The 8-stage methodology (DWTF), including capacity measurement, for client workforce discovery and deployment[cite: 3, 5, 7, 13]. |
| **Level 6** | **Standards & Governance** | Digital Worker, governance, partner certification, operational standards, and portfolio reinterpretation rules[cite: 3, 5, 6, 7, 10, 13]. |
| **Level 7** | **Canon Meta-Layer** | Execution, consistency, lifecycle, versioning, and evolution controls for the Canon[cite: 3, 5, 7, 13]. |

---

## 📁 Repository Directory Structure

```text
nexus-canon/
├── README.md                          # Repository overview & usage rules
├── .cursorrules                       # Global IDE rule for auto-grounding AI models
├── 00-philosophy/
│   ├── capacity-axiom.md              # Level 0: Capacity over Software philosophy
│   └── foundational-beliefs.md        # The 8 Core Beliefs of 3B Nexus
├── 01-ontology/
│   ├── canonical-definitions.md       # Level 1: Standard terms (Digital Worker, Capacity Gap, etc.)
│   └── concept-validation.md          # The 6 Permanent Validation Questions
├── 02-manifesto/
│   └── platform-manifesto.md          # Level 2: Public-facing Manifesto declaration
├── 03-reference-model/
│   ├── nine-layer-architecture.md     # Level 3: 9-Layer conceptual architecture
│   └── workforce-design.md            # Human & Digital Workforce composition patterns
├── 04-blueprint/
│   ├── core-platform-services.md      # Level 4: The 11 Core Reusable Platform Engines
│   ├── platform-engines.md            # Level 4: Engine specifications and legacy crosswalk
│   ├── digital-worker-standard.md     # Level 4: Minimum Digital Worker requirements
│   ├── governance-and-trust.md        # Level 4: Governance and trust controls
│   ├── adjacent-infrastructure.md      # Integration rules for FinOS, GeoCore, Identity, etc.
│   └── schemas/                        # OpenAPI, permission, role, worker, and data contracts
├── 05-dwtf/
│   ├── transformation-framework.md    # Level 5: 8-Stage Digital Workforce Transformation Framework
│   └── capacity-measurement.md        # Level 5: Capacity assessment and indicators
├── 06-implementations/
    ├── portfolio-reinterpretation.md  # Level 6: Reinterpretation of 3B Solutions portfolio
    ├── partner-certification-framework.md # Level 6: Partner lifecycle and certification
    ├── education-amis.md              # Education Workforce Reference Implementation
    ├── transport-transconnect.md      # Transport Workforce Reference Implementation
    ├── agriculture-farmconnect.md     # Agriculture Workforce Reference Implementation
    ├── faith-churchos.md              # Faith Workforce Reference Implementation
    ├── sme-localvibe.md               # SME / Commerce Workforce Reference Implementation
└── 07-meta-layer/
    └── source-to-canon-coverage-matrix.md # Source corpus coverage and resolution status
```[cite: 1, 2, 3, 5, 6, 8, 10, 13, 14]

---

## 🛠️ How to Consume This Repository

### 1. Linking to Product Repositories (Git Submodule)
To link this Canon to specific solution repositories (e.g., AMIS, TransConnect, FarmConnect), run the following command in the target project's root:

```bash
git submodule add [https://github.com/3b-solutions/nexus-canon.git](https://github.com/3b-solutions/nexus-canon.git) docs/nexus-canon
```[cite: 8, 10, 14]

### 2. IDE AI Assistant Auto-Grounding (Cursor / VSCode)
Create a `.cursorrules` or `.github/ai-instructions.md` file in your root workspace containing:

```text
ALWAYS anchor architectural decisions, system design, and software generation in the canonical files under /docs/nexus-canon/[cite: 1, 2, 3, 5].
Design for institutional capacity before software features[cite: 1, 4, 5]. Digital Workers must operate as governed units of capacity under human accountability[cite: 1, 3, 5].
```[cite: 1, 2, 3, 4, 5]

### 3. Concept Validation Rule
Before introducing any new term, feature name, or architecture concept into 3B Nexus, it must pass the **Six Validation Questions**[cite: 3, 7]:
1. Is it genuinely new?[cite: 3, 7]
2. Why is it necessary?[cite: 3, 7]
3. How does it relate to every other concept in the Canon?[cite: 3, 7]
4. Will it still make sense in twenty years?[cite: 3, 7]
5. Can it be taught?[cite: 3, 7]
6. Does it change operational behavior?[cite: 3, 7]

### 4. Implementation and Conformance
Use the Digital Workforce Transformation Framework in `05-dwtf/` for institutional discovery and deployment. Each Digital Worker must have a machine-readable manifest under `06-implementations/workers/` that conforms to `04-blueprint/schemas/digital-worker.schema.json` and maps all nine canonical layers. Execution records must conform to `04-blueprint/schemas/execution-record.schema.json`.

Authorization is contract-first. `04-blueprint/schemas/authorization-permissions.json` defines the explicit permission catalog and the canonical role-to-permission mappings. Each role declares its allowed principal types, scope, permission set, and audit requirement. Runtime identity providers may issue the mapped permissions, but they must not invent role semantics outside this catalog. The transport-neutral `04-blueprint/authorization-assignment-provider.md` contract defines how an external provider may supply assignment facts for Canon roles; it must not become a second permission or policy vocabulary.

Run the local conformance check before proposing a release:

```bash
node .github/scripts/validate-canon.js
```

The check validates JSON documents, the authorization and token-revocation contract artifacts, Digital Worker manifests, execution-record examples, and the canonical engine registry. CI runs the same check on every pull request and push to `main`.

### 5. Runtime Boundary
This repository is the **Canon and contract repository**, not the production runtime. Keep the following here:

* canonical definitions, architecture, governance rules, and transformation methods;
* OpenAPI contracts, JSON Schemas, Digital Worker manifests, and conformance fixtures;
* terminology, structural, and contract validation checks.

Implement the executable platform in a separate runtime repository (for example, `nexus-platform`) that consumes this repository at a pinned tag or commit. The runtime repository should contain the 11 shared engines, API services, integration adapters, deployment configuration, observability, migrations, and end-to-end tests. Sector repositories should consume both the runtime APIs and the same pinned Canon version.

The boundary is intentional: the Canon defines what a compliant system means; the runtime implements how that system operates.

---

## ⚖️ License & Governance

Managed and maintained by **3B Solutions Ltd.** All rights reserved[cite: 1, 6]. Modifying canonical definitions requires formal approval through the Canon Evolution Protocol[cite: 1, 3].