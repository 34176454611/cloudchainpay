# CloudChainPay — 12-Part Ecosystem & Architecture Map

**Canonical ecosystem architecture and implementation-status register**

- Version: 1.0
- Status date: 2026-12-31
- Scope: product boundaries, developer capabilities, protocol/verification systems, network and infrastructure
- Authority: this document defines the 12 numbered ecosystem components and their architectural classification. It does not certify production readiness.

## 1. Architecture principles

CloudChainPay has **12 ecosystem components**, organized into **four architectural layers**. These are three different concepts and must not be conflated:

- **12 ecosystem components** are stable product/capability boundaries and retain their numbers.
- **4 architectural layers** group those components by responsibility.
- **Core technical systems and repositories** are implementation and delivery units. They may serve multiple components.

Twelve components do not mean twelve repositories, twelve deployable services, or twelve independent teams. Do not create a repository or microservice solely to preserve a component number.

The ecosystem separates user-facing products from developer tooling and foundational technology. Products consume developer interfaces and shared protocol/verification capabilities; they do not duplicate them.

## 2. Four-layer architecture

| Layer | Responsibility | Components |
|---|---|---|
| 1. Products | Payment and public-facing user experiences | 01 P2P Payment; 02 Merchant Payments; 11 Payment Explorer |
| 2. Developer | Interfaces and tools for developers and integrators | 10 Developer Platform |
| 3. Protocol & Verification | Interoperable rules, identity, payment verification and portable evidence | 03 Payment Protocol; 05 Verification Engine; 06 Payment Proof; 09 Identity |
| 4. Network & Infrastructure | Wallet connectivity, independent network participation, relaying and self-hosted runtime | 04 Wallet Adapters; 07 Verification Network; 08 Relay Network; 12 Infrastructure |

### Layer 1 — Products

Products are defined by their users, workflows and value proposition. A product may be centrally hosted for usability while preserving non-custodial settlement, exportability and independent verification.

### Layer 2 — Developer

Developer capabilities are a distinct audience and product boundary. SDKs, API references, CLI tools, examples, test vectors, webhooks and integration guides belong here, not inside the merchant-facing product definition.

### Layer 3 — Protocol & Verification

This layer defines the portable contracts and deterministic rules that must remain implementable independently of the official service. The official API may orchestrate verification but must not be the sole authority for payment truth or historical Receipt validity.

### Layer 4 — Network & Infrastructure

This layer enables alternative wallets, independent verifier operators, peer discovery/relay and self-hosted deployments. Hosted infrastructure may be commercially operated, but no single operator should become a mandatory trust anchor where the protocol can avoid it.

## 3. The 12 ecosystem components and evidence-backed status

Status labels describe implementation evidence, not marketing maturity. The status date is 2026-12-31. A repository existing does not mean the corresponding product is complete; a specification or reference implementation does not mean production readiness.

| No. | Component | Layer / nature | Current evidence-backed stage | Current implementation mapping |
|---|---|---|---|---|
| 01 | P2P Payment | Products / end-user product | Planned | No separately accepted P2P product implementation. Reuse Payment Protocol, Verification Engine and Payment Proof; do not create a duplicate payment engine. |
| 02 | Merchant Payments | Products / merchant product | Repository exists; partial implementation | `cloudchainpay-merchant` (Portal) and `cloudchainpay-api` (Core API). Merchant onboarding, API and portal workflows exist in development; production payment verification is not certified. |
| 03 | Payment Protocol | Protocol & Verification / open standard | Repository exists; specification and reference work in progress | `cloudchainpay-protocol`. Schemas, state rules and verifier reference work exist; protocol freeze and production Registry deployment are not established. |
| 04 | Wallet Adapters | Network & Infrastructure / compatibility layer | Planned | No accepted standalone adapter product. Future wallet/client adapters should be reusable libraries or modules, not automatically separate services. |
| 05 | Verification Engine | Protocol & Verification / core engine | API implementation; partial | Primarily mapped to `cloudchainpay-api`. Must be separated logically from API transport/orchestration and made independently testable/reproducible. Production verification gates remain unresolved. |
| 06 | Payment Proof | Protocol & Verification / portable evidence | Protocol implementation; partial | Receipt formats and verification rules map to `cloudchainpay-protocol`, with API issuance/export integration in `cloudchainpay-api`. Independent verification and frozen cross-language contracts remain acceptance requirements. |
| 07 | Verification Network | Network & Infrastructure / independent operator network | Research | No production multi-operator network. Research must define operator discovery, trust minimization, incentives/fees if any, fault handling and reproducible verification. No token incentive is assumed. |
| 08 | Relay Network | Network & Infrastructure / discovery and relay | Research | No deployed peer relay network. Research must define message discovery, relay topology, spam resistance, privacy and censorship/failure behavior. |
| 09 | Identity | Protocol & Verification / identity primitives | Planned | Domain-control challenge exists in Core API work; a complete merchant/operator identity and portable claim model is not accepted. Domain control is not KYC or proof of legal identity. |
| 10 | Developer Platform | Developer / developer-facing product | GitHub documentation and entry points exist; platform incomplete | Website Developers section and documentation in GitHub. No released, complete SDK suite, CLI, developer console or full API reference is evidenced. SDKs and tools remain planned until released and tested. |
| 11 | Payment Explorer | Products / public discovery product | Planned | No accepted public explorer implementation. Must distinguish indexed/discovery data from independently verified payment evidence; public Receipt verification must not require an account. |
| 12 | Infrastructure | Network & Infrastructure / runtime and chain connectivity | Partial implementation | Dockerized API/runtime and early chain-observation work exist across `cloudchainpay-api`; complete self-hosting, production-grade chain adapters, multi-provider resilience and operator documentation are not yet accepted. |

### Status vocabulary

Use these labels consistently:

- **Planned** — approved target scope, no accepted implementation evidence.
- **Research** — feasibility, threat model or architecture research; not an implementation commitment or delivery claim.
- **GitHub / Documentation** — repository or documentation entry exists; the product capability itself is not necessarily implemented.
- **Repository exists** — a dedicated repository exists; feature completeness must be stated separately.
- **Partial implementation** — some code or workflow exists, but acceptance criteria are not all met.
- **In development** — implementation is actively progressing with traceable work.
- **Tested** — defined automated and manual acceptance criteria passed for a stated revision/environment.
- **Production verified** — deployed production behavior has been independently checked. Use only with evidence, date and scope.

Never promote a component's status based solely on a repository, landing page, mockup, README, or planned architecture.

## 4. Product, developer and technical boundaries

### Products are products

- **01 P2P Payment** serves payer-to-recipient flows.
- **02 Merchant Payments** serves merchant checkout, order/payment lifecycle and merchant operations.
- **11 Payment Explorer** serves public discovery and inspection of payment requests, transactions and proofs.

These are separate user experiences and product propositions. They may share the same Intent model, Verification Engine, Payment Proof format, chain adapters and API infrastructure.

### Developer is developer

**10 Developer Platform** serves integrators and builders. It owns developer documentation, OpenAPI references, SDKs, CLI, examples, webhook tooling, sandbox/test vectors and compatibility suites. Merchant Portal UX and consumer P2P UX are not part of this boundary.

### Shared technical systems

The following should be shared capabilities rather than copied into each product:

1. Payment Protocol contracts and schemas.
2. Payment Intent and lifecycle/state machine.
3. Chain Adapter interface and network-specific adapters.
4. Verification Engine and deterministic rule set.
5. Payment Proof / Receipt generation and independent verification.
6. Identity claims and authority model.
7. API transport, authentication, authorization, idempotency and webhook delivery.
8. Observability, deployment, secrets and self-hosting toolkit.

The Verification Engine must be callable by the hosted Core API and independently runnable by third parties where practical. The same protocol test vectors must produce the same deterministic result across implementations.

## 5. Repository mapping — repositories are not components

| Repository / codebase | Primary responsibility | Components served | Boundary |
|---|---|---|---|
| `34176454611/cloudchainpay` | Official website, public product architecture, developer entry points and project documentation | 01, 02, 03, 10, 11 (presentation/documentation only) | Website pages do not prove backend capability or production readiness. |
| `34176454611/cloudchainpay-api` | Core API, merchant workflows, Intent lifecycle, chain observation/verification orchestration, Receipt and Webhook services | 02, 05, 06, 09, 12 | Modular monolith first; API is not the protocol trust root. |
| `34176454611/cloudchainpay-protocol` | Open specifications, schemas, state machines, Registry design and reference verifier/test vectors | 03, 06, 09 | Language-agnostic contracts; no production Registry claim until deployment and verification evidence exist. |
| `34176454611/cloudchainpay-merchant` | Merchant-facing Portal and merchant workflows | 02, 10 (merchant integration surface only) | Separate frontend/service boundary consuming Core API contracts; not a duplicate payment engine. |
| Future SDK / adapter / verifier repositories | Split only when language, release, ownership or independent deployment requires it | 04, 05, 06, 10, 12 | Do not create prematurely; first establish stable contracts and shared test vectors. |
| Future network operator deployments | Independent verifier and relay operators | 07, 08, 12 | Multiple independently controlled operators; not one official hosted cluster renamed as a decentralized network. |

A component may span multiple repositories. A repository may implement capabilities for multiple components. Track code ownership at module/package level when a finer mapping is needed.

## 6. Dependency and consolidation plan

The implementation order is dependency-driven, not a requirement to finish all 12 components sequentially.

| Shared capability / component | Depends on | Enables |
|---|---|---|
| 03 Payment Protocol | Domain model, threat model, deterministic schemas and versioning | 05, 06, 09, 01, 02, 10, 11 |
| 05 Verification Engine | 03, chain adapter interface, evidence sources, finality/reorg policy | 06, 01, 02, 07, 11 |
| 06 Payment Proof | 03, 05, canonicalization/hash/signature rules | 01, 02, 07, 10, 11 |
| 09 Identity | 03 identity/authority model, domain/wallet proof mechanisms | 02, 07, 08, 10 |
| 04 Wallet Adapters | Wallet/client capability interface, supported chain profiles | 01, 02 |
| 12 Infrastructure | API/runtime contracts, chain adapters, operations/security model | 02, 05, 07, 08, 10, 11 |
| 10 Developer Platform | Stable 03/05/06/09/12 contracts and examples | Third-party integrations across products |
| 01 / 02 / 11 Products | Shared protocol, verification, proof and relevant UX/API | End-user and merchant adoption |
| 07 / 08 Networks | Stable verification/identity/relay protocols, operator model and security analysis | Independent operation and resilient discovery |

### Consolidation decisions

- P2P and Merchant Payments remain separate products but share the same protocol, Intent lifecycle, chain adapters, Verification Engine and Payment Proof.
- Developer Platform remains a separate developer-facing product boundary; SDKs and docs are not a sub-feature of Merchant Payments.
- Payment Protocol, Verification Engine and Payment Proof remain distinct responsibilities, even if some code initially lives in one repository.
- Core API remains a modular monolith until real scaling, ownership, security or deployment requirements justify extraction.
- Wallet adapters are reusable compatibility modules; do not assume a separate wallet-adapter microservice.
- Verification Network and Relay Network are research-stage network architectures, not aliases for hosted API workers.
- Infrastructure is a cross-cutting capability, not a standalone end-user payment product.

## 7. Decentralization and commercial operation

| Capability | May be commercially hosted | Must remain open / independently verifiable |
|---|---|---|
| P2P and merchant UX | Yes | Users retain control of funds; payment facts and exported proof are not trapped in the UI. |
| Core API and Portal | Yes | Public contracts, export paths, protocol rules and Receipt verification cannot depend exclusively on the operator. |
| Protocol and Payment Proof | Commercial support is possible | Specifications, schemas and verification rules must be public and implementable by third parties. |
| Verification Engine | Hosted verification is possible | Deterministic rules and test vectors must be reproducible; no single operator's boolean is authoritative. |
| Verification / Relay Networks | Operators may charge for services | Multiple independent operators and transparent failure/trust assumptions; no mandatory project token. |
| Identity | Attestation services may be offered | Identity claims, issuer scope and verification method must be explicit; no hidden universal central identity root. |
| Infrastructure | Managed hosting is allowed | Self-hosting path, portable data and provider alternatives should be documented. |

## 8. Acceptance and governance

A component is not complete until its scope-specific acceptance criteria, security review, documentation, deployment/test reproducibility and status evidence are recorded. At minimum, each component record must include:

- Product/capability owner and intended users.
- Functional scope and explicit non-goals.
- Layer and shared-system dependencies.
- Repository, package/module and deployment mapping.
- Decentralization and trust boundary.
- Current stage, evidence link, tested revision and known gaps.
- API/schema compatibility and migration policy where applicable.
- Security, privacy, abuse and operational failure cases.
- Acceptance tests and release criteria.

The project owner must approve material architecture changes. Do not merge PRs, deploy production, deploy mainnet contracts, change DNS, or make irreversible migrations without explicit authorization.

## 9. Status maintenance

Update the status table only from verifiable repository, CI, test, deployment or operator evidence. Include an "as of" date. If evidence is missing or contradictory, use the lower-confidence stage and record the gap. Website badges, README statements and roadmap labels must match this register.


## 10. End-to-end payment evidence flow

The public website's purchase example is an explanatory architecture view, not a live transaction, a deployed production flow or a frozen protocol specification. Example buyer, merchant, order, payment and transaction identifiers are illustrative only.

The core lifecycle is:

1. **Payment Intent** — the merchant creates a structured request containing the merchant identity/authority reference, network identifier, token contract, exact amount, recipient, validity window and order reference. A signature authenticates the issuer's statement under the applicable protocol rules; it does not move funds.
2. **On-chain Transfer** — the buyer authorizes a transfer from a wallet they control. A transaction hash supplied by the buyer is a discovery hint, not sufficient proof by itself.
3. **Evidence Binding** — a verifier matches the Intent to concrete chain evidence. Checks include chain/network identity, token contract address, canonical transfer event, sender/recipient, exact integer amount and token decimals, transaction execution status, block reference and unique-claim/replay rules. Split payments, duplicate use and reorg handling must be explicitly specified.
4. **Deterministic Verification** — apply the versioned verification policy, including Intent validity/signature, chain evidence provenance, confirmation/finality requirements and source disagreement handling. Results must distinguish `VERIFIED`, `INDETERMINATE` and `INVALID`; missing or conflicting evidence must never be promoted to success.
5. **Portable Receipt** — issue a structured Receipt only after the relevant verification policy passes. It should identify the protocol/schema/rule version and carry the Intent digest, evidence references, network identity, verification statement and issuer attribution. A Receipt signature proves issuer attribution and content integrity under its signing rules; it does not independently prove external-chain facts.
6. **Independent Verification** — a third party validates the Receipt structure and signature, then independently obtains or inspects the referenced chain evidence as required by the verification profile. Historical verification must not require the official CloudChainPay API to remain online.

### Registry is an optional claim-anchoring layer

A Registry may publish or anchor merchant claims, identifiers, authorization references or lifecycle declarations. It is not an external-chain oracle and cannot independently prove a transfer on Ethereum, TRON or another payment network. Receipt creation and third-party verification must not depend on Registry availability unless a future, explicitly versioned protocol profile defines a narrowly scoped Registry requirement. The default trust model treats Registry data as a claim/reference source, not payment truth.

### Verification requirements

- Validate the token contract address and canonical transfer event; token names and symbols are not authoritative identifiers.
- Represent amounts exactly using integer base units and token decimals; do not use floating-point arithmetic.
- Apply network-specific confirmation/finality and reorganization policies.
- Track evidence provenance and avoid treating one RPC provider's response as unquestionable truth.
- Define uniqueness scope and replay protection for transaction/log evidence.
- Do not assume a signature algorithm (including Ed25519) until the protocol signature suite and domain separation are formally approved.
- Make offline Receipt integrity checks distinct from live chain-state verification; an offline verifier cannot infer current finality without trusted chain evidence.


## 11. Payment History Portability — V1.0 core capability

Payment History Portability is a cross-cutting V1.0 capability, not a new thirteenth ecosystem component and not merely a Receipt download button. It spans 03 Payment Protocol, 05 Verification Engine, 06 Payment Proof, 10 Developer Platform and 12 Infrastructure, and is consumed by P2P Payment, Merchant Payments and Payment Explorer.

### Objective

If the CloudChainPay website, hosted API, operator database and official servers all become unavailable, payers and merchants must still be able to recover the records they retained, inspect public chain transactions, verify saved Receipt integrity and independently re-run the applicable on-chain checks.

The platform must not be the sole owner, storage location or permanent verification dependency for payment history.

### Required capabilities

1. **Export** — export Payment Intents, Receipts, verification statements, evidence references, network/transaction identifiers and retained merchant/order bindings in a documented open format.
2. **Import** — import an export package into another compatible client or self-hosted service; validate schema/version, checksums, signatures and duplicate/conflicting records.
3. **Backup & restore** — allow payers and merchants to back up and restore their own records without an active CloudChainPay account.
4. **Offline Receipt integrity verification** — validate Receipt schema, canonical representation, signature and content integrity using retained public keys/specifications. Offline signature verification does not prove current chain state or external-chain facts.
5. **Independent chain lookup** — retrieve and re-check referenced transactions using an independently selected RPC provider, full node or public chain data source.
6. **Self-hosted history** — provide documented interfaces and formats that permit a merchant or third party to run a replaceable history index/query service.
7. **Open data specification** — publish versioned schemas, field semantics, canonicalization/signature rules and migration guidance; do not require proprietary account IDs or official API lookups to interpret an export.
8. **No secret export** — never include private keys, seed phrases, API secrets or signing credentials in a payment-history package.

### Data ownership and recovery boundary

- Public chain transaction data remains queryable subject to the availability and continuity of the relevant blockchain and independent data sources.
- A saved Receipt can be checked for integrity and issuer signature when the required public key and verification specification are retained.
- To establish on-chain payment truth, the verifier must independently retrieve or inspect the referenced chain evidence and apply the versioned network/finality rules.
- Order IDs, product descriptions, customer metadata, merchant notes and other private business relationships are not automatically stored on public blockchains. They are recoverable only when the payer or merchant retained/exported the corresponding data.
- A self-hosted index can reconstruct public chain activity, but cannot recreate private database records that were never exported or backed up.
- An offline signature check and an independent chain-state verification are separate operations and must be represented separately in the UI and API.

### V1.0 acceptance — Platform Shutdown Test

Simulate complete unavailability of the official website, API, database and all CloudChainPay-hosted services. Verify that:

- A payer can restore a previously exported payment-history package in a compatible client.
- A merchant can restore exported payment records and the retained order-to-payment bindings.
- A third party can validate saved Receipt structure, signature and integrity without calling the official API.
- A verifier can retrieve the referenced transaction from an independent chain data source and re-run the applicable verification rules.
- The import process preserves original identifiers, timestamps, evidence provenance and protocol/rule versions, and reports conflicts rather than silently overwriting records.
- No private key, seed phrase or API secret is needed to inspect or verify exported history.
- Missing, conflicting or unavailable chain evidence remains INDETERMINATE; the platform shutdown test must not convert uncertainty into VERIFIED.

The test proves portability only for data actually retained by the user or merchant. It must not claim recovery of unbacked private data.

### Delivery mapping

- Protocol / Payment Proof: versioned portable export schema, Receipt integrity rules, public-key retention/discovery and migration policy.
- Core API: export/import endpoints or stable export jobs, idempotent imports, integrity reports and explicit ownership/authorization checks.
- Merchant Portal: merchant history export, backup and restore workflows.
- Developer Platform: offline verifier, schemas, SDK/CLI support and independent lookup guidance.
- Website / Docs / Security: explain the shutdown boundary and distinguish offline Receipt integrity from independent chain verification.
- Infrastructure: self-hosting and data migration documentation; no single hosted indexer is mandatory for interpreting retained records.
