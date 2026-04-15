# **Governance & Ownership Model for Aeris-Chain**

## **Key Clarification (Authoritative Statement)**

**Aeris-Chain (Private Phase) is fully owned, governed, and controlled by CIMB.  
V SYSTEMS acts strictly as a _technical service provider and node operator_, with no governance rights during the private chain phase.  
Governance participation by V SYSTEMS is only applicable in the future _consortium phase_.**

## **1\. Network Ownership & Control Model**

### **1.1 Chain Ownership**

- **Legal & Operational Owner:** CIMB
- **Chain Authority:** CIMB Digital Assets / Innovation Unit (or equivalent)
- **Governance Authority:** 100% CIMB-controlled during private phase

Aeris-Chain is not a shared network in Phase 1-2.  
<br/>It is a **single-owner private blockchain** with outsourced technical operations.

### **1.2 Overall Architecture**


## **2\. Updated Consensus & Validator Model**

### **2.1 Consensus Mechanism (Unchanged)**

- **Proof-of-Authority (PoA)**
- Deterministic finality
- Gasless transaction model

### **2.2 Validator Roles (Re-Specified)**

| **Validator Aspect**    | **Specification**                                                     |
| ----------------------- | --------------------------------------------------------------------- |
| **Validator Ownership** | Validators are _logically owned by CIMB_, regardless of hosting party |
| ---                     | ---                                                                   |
| **Validator Operators** | CIMB (primary) + V SYSTEMS (technical operator, delegated)            |
| ---                     | ---                                                                   |
| **Governance Rights**   | **CIMB only**                                                         |
| ---                     | ---                                                                   |
| **Block Production**    | Equal rotation under PoA                                              |
| ---                     | ---                                                                   |
| **Voting / Authority**  | CIMB-controlled governance contract                                   |
| ---                     | ---                                                                   |

###

###

### **2.3 Initial Validator Topology (Revised)**

- **Validator Count:** 3
- **Logical Authority:** CIMB
- **Operational Breakdown:**
  - 1 × Validator operated directly by CIMB
  - 2 × Validators **operated by V SYSTEMS under CIMB mandate  
     **
- **Key Constraint:  
   **V SYSTEMS validators **do not** possess:
  - Voting rights
  - Validator admission/removal authority
  - Protocol upgrade authority

They operate nodes **as managed infrastructure**, not as sovereign validators.

## **3\. Governance Architecture (Private Chain Phase)**

### **3.1 Governance Scope (CIMB-Exclusive)**

All governance actions are executed via **Only signed actions, config files, and infra pipelines.**

**3.1.1 Validator Set Control (CIMB-Controlled Actions)**

- Validator admission / removal
- Temporarily disable validator / re-enable validator
- Replace Validator key
- Define validator quorum
- Emergency pause / resume
- Define Max / min validator count
- Bridge enablement (future)

**3.1.2 Consensus Parameters (CIMB-Configurable Parameters)**

- Block time (e.g, 3s - 5s )
- Epoch Length
- Validator rotation rules
- Block prosper order
- Fault tolerance thresholds
- Finality Rules (PoA Assumptions)

**3.1.3 Network Lifecycle Controls (CIMB-Exclusive Control)**

- Pause block production (network halt)
- Resume block production
- Trigger controlled chain shutdown
- Restart chain with same validator set
- Restart chain with modified validator set

**3.1.4 Protocol / Client Version Control (Approval Controls)**

- Approved validator client
- Approved client version / hash
- Activation height for upgrades
- Rejection of unapproved binaries

**3.1.5 Validation or Identity & Authority Mapping**

- Validator public key registry
- Mapping of:
  - Validator ID
  - Operator
  - Status (active / inactive)
- Validator metadata (non-consensus)

### **3.2 Governance Smart Contracts**

- **Governance Admin Contract**
  - Owners: CIMB-appointed signatories only
  - Threshold: M-of-N (e.g. 3-of-5)

- **Validator Registry Contract**
  - Validators registered **by CIMB**
  - Operator metadata may reference V SYSTEMS, but authority remains CIMB

- **Upgrade Executor**
  - Timelocked execution
  - Emergency bypass only via CIMB emergency multisig

## **4\. Security & Trust Model**

### **4.1 Trust Assumptions**

- CIMB is the **sole trust anchor**
- V SYSTEMS is a **trusted technical vendor**, not a trust authority
- No external party has protocol-level sovereignty

### **4.2 Key Management**

A **validator signing key** is the cryptographic private key used by a validator node to:

- Sign blocks
- Sign consensus messages
- Prove authority to participate in block production
- Validator signing keys:
  - Generated under CIMB-approved procedures
  - Stored in HSM / KMS where applicable from TBPP Program

- V SYSTEMS:
  - May operate nodes
  - **Never controls governance keys**


## **5\. Updated Phase Breakdown**

### **Phase 1: Private Chain (CIMB-Owned)**

**Status:** Single-owner private blockchain

- CIMB owns:
  - Governance
  - Validator registry
  - Upgrade authority

- V SYSTEMS provides:
  - Node hosting
  - Monitoring
  - DevOps support

- **No consortium semantics**

### **Phase 2: Operational Hardening**

- Same governance model
- Improved resilience, DR, audits
- Optional increase to 4-5 validators **still CIMB-owned**


### **Phase 3: Consortium Transition (Future State)**

The governance model **changes only in Phase 3**, never before.

#### **Consortium Enablement Actions**

- Migration to **Consortium Governance Contract**
- Introduction of:
  - Weighted or equal validator voting
  - On-chain proposals
- Admission of:
  - V SYSTEMS as **governance participant**
  - Other regulated institutions

#### **Key Rule**

**Consortium governance is opt-in and requires explicit CIMB approval.**

# **Governance & Ownership Model for Aeris-Chain**

## **1.0 Introduction and scope**

This document defines the system-level and RBAC requirements for the Malaysia Financial Consortium Blockchain. It covers the relay chain operated by VSYS, the two founding PoA side-chains operated by CIMB Bank and Maybank, and the bridge governance contract that mediates cross-chain token transfers between them.

## **2.0 Data Visibility Matrix**

### 2.1 Data Residency and Privacy

| **ID** | **Data category**            | **Description**                                                         | **Storage location**                       |
| ------ | ---------------------------- | ----------------------------------------------------------------------- | ------------------------------------------ |
| D1     | Raw transaction (full)       | Sender, receiver, amount, token type, timestamp, memo                   | Bank side-chain (private)                  |
| ---    | ---                          | ---                                                                     | ---                                        |
| D2     | Transaction commitment       | Hash of raw transaction (non-reversible)                                | Relay chain (public within consortium)     |
| ---    | ---                          | ---                                                                     | ---                                        |
| D3     | Account balance (full)       | Current balance of a specific wallet for a specific token               | Bank side-chain (private)                  |
| ---    | ---                          | ---                                                                     | ---                                        |
| D4     | Account balance commitment   | Hash or ZK-commitment of balance                                        | Optional - could be on relay for audit     |
| ---    | ---                          | ---                                                                     | ---                                        |
| D5     | Token metadata               | Token name, total supply, issuer, mint/burn events                      | Side-chain + relay (for cross-chain pairs) |
| ---    | ---                          | ---                                                                     | ---                                        |
| D6     | Role assignment              | Which address has which role, expiry, grantor                           | Side-chain + relay (hashed for privacy)    |
| ---    | ---                          | ---                                                                     | ---                                        |
| D7     | KYC↔wallet mapping           | Real-world identity linked to on-chain pseudonym                        | Off-chain (bank's internal DB)             |
| ---    | ---                          | ---                                                                     | ---                                        |
| D8     | Cross-chain transfer request | Source chain, destination chain, asset type, amount, escrow hash        | Relay chain (BGC)                          |
| ---    | ---                          | ---                                                                     | ---                                        |
| D9     | Cross-chain settlement event | Completion, timeout, refund, fee                                        | Relay chain (BGC audit log)                |
| ---    | ---                          | ---                                                                     | ---                                        |
| D10    | Compliance flag / freeze     | Flagged wallet, reason, reviewer, timestamp                             | Side-chain + relay (restricted)            |
| ---    | ---                          | ---                                                                     | ---                                        |
| D11    | Aggregate metrics            | Total daily volume per bank, cross-chain count, average settlement time | Relay chain (BNM observer interface)       |
| ---    | ---                          | ---                                                                     | ---                                        |

### 2.2 Role-Based Data Visibility Matrix

| **Data Category**               | **Consortium Admin (VSYS)**           | **Bank Admin (own bank)**                 | **Bank Admin (other bank)**                                            | **Token Issuer (own token)**                                      | **Investor (own wallet)** | **Cross-Chain Trader**                               | **Compliance Officer (own bank)** | **BNM Observer**                     |
| ------------------------------- | ------------------------------------- | ----------------------------------------- | ---------------------------------------------------------------------- | ----------------------------------------------------------------- | ------------------------- | ---------------------------------------------------- | --------------------------------- | ------------------------------------ |
| D1 Raw transaction (own bank)   | NONE                                  | FULL                                      | NONE                                                                   | FULL (for tokens they issued)                                     | FULL (only own txs)       | NONE                                                 | FULL                              | NONE                                 |
| ---                             | ---                                   | ---                                       | ---                                                                    | ---                                                               | ---                       | ---                                                  | ---                               | ---                                  |
| D1 Raw transaction (other bank) | NONE                                  | NONE                                      | NONE                                                                   | NONE                                                              | NONE                      | NONE                                                 | NONE                              | NONE                                 |
| ---                             | ---                                   | ---                                       | ---                                                                    | ---                                                               | ---                       | ---                                                  | ---                               | ---                                  |
| D2 Transaction commitment       | FULL                                  | FULL (all from own chain)                 | HASH only                                                              | HASH only                                                         | HASH only                 | HASH only (for cross-chain transfers they initiated) | FULL                              | AGG (counts only)                    |
| ---                             | ---                                   | ---                                       | ---                                                                    | ---                                                               | ---                       | ---                                                  | ---                               | ---                                  |
| D3 Balance full (own bank)      | NONE                                  | FULL                                      | NONE                                                                   | FULL (for tokens they issued)                                     | FULL (own balance)        | NONE                                                 | FULL                              | NONE                                 |
| ---                             | ---                                   | ---                                       | ---                                                                    | ---                                                               | ---                       | ---                                                  | ---                               | ---                                  |
| D3 Balance full (other bank)    | NONE                                  | NONE                                      | NONE                                                                   | NONE                                                              | NONE                      | NONE                                                 | NONE                              | NONE                                 |
| ---                             | ---                                   | ---                                       | ---                                                                    | ---                                                               | ---                       | ---                                                  | ---                               | ---                                  |
| D4 Balance commitment           | HASH (all)                            | HASH (all)                                | HASH (all)                                                             | HASH (own tokens)                                                 | HASH (own)                | HASH (own)                                           | HASH (all)                        | NONE                                 |
| ---                             | ---                                   | ---                                       | ---                                                                    | ---                                                               | ---                       | ---                                                  | ---                               | ---                                  |
| D5 Token metadata               | FULL (all)                            | FULL (all)                                | FULL (only cross-chain enabled tokens)                                 | FULL (own tokens)                                                 | FULL (tokens they hold)   | FULL (trading pairs)                                 | FULL (all)                        | AGG (list of token types, no supply) |
| ---                             | ---                                   | ---                                       | ---                                                                    | ---                                                               | ---                       | ---                                                  | ---                               | ---                                  |
| D6 Role assignment              | FULL (all roles)                      | FULL (own bank roles)                     | NONE (except existence of Cross-Chain Trader role for specific wallet) | NONE                                                              | NONE (except own roles)   | NONE (except own roles)                              | FULL (own bank)                   | NONE                                 |
| ---                             | ---                                   | ---                                       | ---                                                                    | ---                                                               | ---                       | ---                                                  | ---                               | ---                                  |
| D7 KYC↔wallet mapping           | NONE                                  | FULL (own bank)                           | NONE                                                                   | REDACTED (issuer sees investor pseudonym only, not real identity) | NONE                      | NONE                                                 | FULL (own bank)                   | NONE                                 |
| ---                             | ---                                   | ---                                       | ---                                                                    | ---                                                               | ---                       | ---                                                  | ---                               | ---                                  |
| D8 Cross-chain transfer request | FULL (all)                            | FULL (own outbound + inbound to own bank) | REDACTED (amount only, no counterparty identity unless consented)      | NONE                                                              | NONE (unless initiator)   | FULL (own initiated + counterparty trades)           | FULL (own bank)                   | AGG (daily volume per pair)          |
| ---                             | ---                                   | ---                                       | ---                                                                    | ---                                                               | ---                       | ---                                                  | ---                               | ---                                  |
| D9 Cross-chain settlement event | FULL (all)                            | FULL (involving own bank)                 | REDACTED (existence only, no amounts)                                  | NONE                                                              | NONE                      | FULL (own trades)                                    | FULL (own bank)                   | AGG (settlement counts, avg latency) |
| ---                             | ---                                   | ---                                       | ---                                                                    | ---                                                               | ---                       | ---                                                  | ---                               | ---                                  |
| D10 Compliance flag / freeze    | REDACTED (exists but not who flagged) | FULL (own bank flags)                     | NONE                                                                   | REDACTED (token frozen, not who)                                  | FULL (own flag status)    | NONE                                                 | FULL (own bank)                   | AGG (number of flags per month)      |
| ---                             | ---                                   | ---                                       | ---                                                                    | ---                                                               | ---                       | ---                                                  | ---                               | ---                                  |
| D11 Aggregate metrics           | FULL                                  | FULL (own bank + consortium totals)       | FULL (consortium totals only)                                          | AGG (own token volume)                                            | NONE                      | AGG (cross-chain volume they participated in)        | FULL (own bank + consortium)      | FULL (all aggregates)                |
| ---                             | ---                                   | ---                                       | ---                                                                    | ---                                                               | ---                       | ---                                                  | ---                               | ---                                  |

### 2.3 Role-Based Data Visibility Matrix

### **Matrix 1: Per-Bank Node Operator Roles**

| Role               | Permissions                                                             | Who gets this                                                                                     |
| ------------------ | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Bank Super Admin   | Create/delete users, roles, permissions; assign/unassign roles to users | Bank's blockchain governance lead. Credentials should be stored in a **PAM system**. As an asset. |
| ---                | ---                                                                     | ---                                                                                               |
| VNode Operator     | Upload CPIs, create/update virtual nodes                                | Bank's infrastructure team                                                                        |
| ---                | ---                                                                     | ---                                                                                               |
| Flow Developer     | Reset virtual nodes, sync vaults, change node state                     | Bank's Blockchain developer                                                                       |
| ---                | ---                                                                     | ---                                                                                               |
| Flow Executor      | Run flows on specified virtual nodes                                    | Bank's trading desk                                                                               |
| ---                | ---                                                                     | ---                                                                                               |
| Compliance Officer | Query vault, access transaction history (within bank's own data)        | Bank's AML/compliance team                                                                        |
| ---                | ---                                                                     | ---                                                                                               |
| Monitor            | Observe node health and network status only                             | Bank's NOC/SRE team                                                                               |
| ---                | ---                                                                     | ---                                                                                               |

### **Matrix 2: VSYS as Notary Operator**

| Role                        | Permissions                                          | What they see                                                       |
| --------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------- |
| Notary Cluster Admin        | Operate notary workers, manage cluster configuration | Notary configuration only                                           |
| ---                         | ---                                                  | ---                                                                 |
| Notary Consensus Operator   | Sign/notarize transactions, prevent double-spends    | Input state references (IDs), time windows - no transaction content |
| ---                         | ---                                                  | ---                                                                 |
| Consortium Governance Admin | Manage network parameters, onboard new banks         | Network map service configuration                                   |
| ---                         | ---                                                  | ---                                                                 |

### **Matrix 3: Data Visibility Across Nodes**

| Data Type                          | CIMB Node          | Maybank Node       | VSYS Notary Node                 |
| ---------------------------------- | ------------------ | ------------------ | -------------------------------- |
| CIMB's own transactions (full)     | Full               | None (not party)   | None (not party)                 |
| ---                                | ---                | ---                | ---                              |
| Maybank's own transactions (full)  | None               | Full               | None                             |
| ---                                | ---                | ---                | ---                              |
| CIMB↔Maybank joint transaction     | Full (as party)    | Full (as party)    | Input refs only (non-validating) |
| ---                                | ---                | ---                | ---                              |
| Cross-bank swap (CIMB↔Maybank)     | Full (as party)    | Full (as party)    | Input refs only                  |
| ---                                | ---                | ---                | ---                              |
| Audit trail for joint transactions | Full (own records) | Full (own records) | Transaction IDs, timestamps      |
| ---                                | ---                | ---                | ---                              |

## **3\. GUI (Graphical User Interface) - For Business Users**

VSYS Consortium includes a web-based Enterprise GUI - a web-based dashboard for managing users, roles, and monitoring node activity. For custom consortium chains, banks often build their own internal dashboards that wrap the REST API, providing a user-friendly interface for:

- Creating and disabling user accounts
- Assigning roles to users
- Viewing audit logs of who did what
- Managing API keys for automated systems

### **3.1 Principle of Least Privilege**

This means:

- A trader gets FlowExecutorRole (can execute trades) but NOT VNodeCreatorRole (cannot deploy new smart contracts)
- A compliance officer gets read-only permissions but no execution rights
- A devops engineer gets VNodeCreatorRole but not FlowExecutorRole

### **3.2 Separation of Duties (SoD)**

Critical operations should require multiple roles or approvals. For example:

- Deploying a new token contract might require approval from both AerisDeveloperRole and BankAdminRole
- No single user should have both "create user" and "execute large trades" permissions

FISCO BCOS (a major consortium chain) emphasizes this as "DO separation" (development and operations separation) - the person who deploys contracts should not be the same person who signs transactions.

### **3.3 Use Default Roles Where Possible, Extend Where Needed**

| Default Role       | Permissions                                                    |
| ------------------ | -------------------------------------------------------------- |
| UserAdminRole      | Create/delete users, roles, permissions; assign/unassign roles |
| ---                | ---                                                            |
| VNodeCreatorRole   | Upload CPIs, create/update virtual nodes                       |
| ---                | ---                                                            |
| AerisDeveloperRole | Reset virtual nodes, sync vaults, change node state            |
| ---                | ---                                                            |
| FlowExecutorRole   | Execute flows on a specified virtual node                      |
| ---                | ---                                                            |

For your consortium, you will likely need custom roles like CrossChainTrader or ComplianceOfficer. These can be created manually using the REST API or CLI.

### **3.4 Role Hierarchies and Inheritance**

Aeris supports nested groups - a user belongs to a single group, but groups can be nested. This allows for role inheritance: a user in the "TradingDesk" group inherits all roles assigned to that group.

For your consortium:

- Group: CIMB_Traders → inherits FlowExecutorRole + CrossChainTrader
- Group: CIMB_Compliance → inherits AuditorRole (read-only)
- Individual users can have additional roles on top of group assignments

### **3.5 Audit Trail for All Role Changes**

Every role grant, revocation, and assignment change must be logged and auditable. Aeris's RBAC system includes:

- Change audit entries that reference the acting user
- Salt and hashed passwords with configurable expiry periods
- "Deny" permissions that override "allow" for fine-grained control

For your consortium, you should also:

- Emit on-chain events for role changes involving the CrossChainTrader role
- Notify both banks' compliance officers when cross-chain trading permissions change
- Maintain an immutable log of who granted which role to whom and when

### **3.5 Audit Trail for All Role Changes**

Every role grant, revocation, and assignment change must be logged and auditable. Aeris's RBAC system includes:

- Change audit entries that reference the acting user
- Salt and hashed passwords with configurable expiry periods
- "Deny" permissions that override "allow" for fine-grained control

For your consortium, you should also:

- Emit on-chain events for role changes involving the CrossChainTrader role
- Notify both banks' compliance officers when cross-chain trading permissions change
- Maintain an immutable log of who granted which role to whom and when

### **3.6 Time-Bound Roles**

Critical roles like CrossChainTrader should have expiry dates. Aeris supports password expiry; you can extend this to role expiry by implementing a scheduled revocation check. Your earlier requirements document already specifies a 12-month maximum validity for Cross-Chain Trader - this is excellent practice.

### **3.7 No Self-Granting**

Aeris enforces that a user with permission to create other users cannot assign more permissions than they currently have. This prevents privilege escalation. Your consortium must ensure this principle is enforced across all RBAC operations.

## **4\. Practical Implementation: How a Bank Would Set This Up**

Here's a step-by-step example for CIMB setting up their node:

| Step | Action                                                 | Performed By               | Tool                            |
| ---- | ------------------------------------------------------ | -------------------------- | ------------------------------- |
| 1    | Deploy Aeris node                                      | IT team                    | Ansible/scripts                 |
| ---  | ---                                                    | ---                        | ---                             |
| 2    | Bootstrap initial "super admin"                        | VSYS (consortium operator) | Aeris CLI                       |
| ---  | ---                                                    | ---                        | ---                             |
| 3    | Create CIMB_SuperAdmin user with UserAdminRole         | Super admin (temp)         | Aeris CLI or REST API           |
| ---  | ---                                                    | ---                        | ---                             |
| 4    | Create groups: Traders, Compliance, DevOps             | CIMB Super Admin           | REST API or GUI                 |
| ---  | ---                                                    | ---                        | ---                             |
| 5    | Create custom roles: CrossChainTrader, BondIssuer      | CIMB Super Admin           | REST API                        |
| ---  | ---                                                    | ---                        | ---                             |
| 6    | Assign permissions to custom roles                     | CIMB Super Admin           | REST API                        |
| ---  | ---                                                    | ---                        | ---                             |
| 7    | Create individual users (traders, compliance officers) | CIMB Super Admin           | REST API or GUI                 |
| ---  | ---                                                    | ---                        | ---                             |
| 8    | Assign users to groups and roles                       | CIMB Super Admin           | REST API or GUI                 |
| ---  | ---                                                    | ---                        | ---                             |
| 9    | Distribute credentials to users                        | CIMB Super Admin           | Out-of-band (secure email, HSM) |
| ---  | ---                                                    | --- 


# **VSYS Notary Operator**

## **1\. VSYS Internal RBAC Roles (People at VSYS)**

##

These are roles assigned to individuals or teams within VSYS who operate the consortium infrastructure. They should follow the least privilege and separation of duties.

| **Role Names**              | **Who at VSYS fills this**                                                                                                                                                                                | **Who at VSYS fills this**                                                          |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Notary Cluster Admin        | Manages notary workers, cluster config, key rotation - required bank approval for major changes with no bank approval. However, key rotation and cluster upgrades are still logged and notified to banks. | VSYS SRE / Blockchain Infrastructure Lead                                           |
| ---                         | ---                                                                                                                                                                                                       | ---                                                                                 |
| Notary Consensus Operator   | Signs notarizations, prevents double‑spends - purely operational                                                                                                                                          | VSYS On‑call Notary Operator (rotating)                                             |
| ---                         | ---                                                                                                                                                                                                       | ---                                                                                 |
| Consortium Governance Admin | This role makes all unilateral decisions: add/remove banks, change fees, pause network, update consortium rules. No voting.                                                                               | VSYS Chief Architect / Consortium Manager (with 2‑person rule for critical actions) |
| ---                         | ---                                                                                                                                                                                                       | ---                                                                                 |

| VSYS Internal Role        | Old Name (if any)                                                     | Permissions                                                                            | Restrictions                                                                                                 | 2‑Person Rule Required?                                       |
| ------------------------- | --------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------- |
| Notary Cluster Admin      | Notary Cluster Admin                                                  | Configure notary workers, update software, manage backups, rotate keys (with notice)   | Cannot change notary validation policy to "validating" (would break trust). Cannot view transaction content. | No (except key rotation requires Key Custodian co‑sign)       |
| ---                       | ---                                                                   | ---                                                                                    | ---                                                                                                          | ---                                                           |
| Notary Consensus Operator | Notary Consensus Operator                                             | Sign notarization requests, monitor notary health                                      | Cannot access notary admin functions. Cannot change cluster config.                                          | No                                                            |
| ---                       | ---                                                                   | ---                                                                                    | ---                                                                                                          | ---                                                           |
| Consortium Operator Admin | Consortium Governance Admin + Permissioning Admin + Network Map Admin | Add/remove banks, update network parameters, pause notary, manage consortium whitelist | Cannot read bank vaults. Cannot modify bank's internal RBAC.                                                 | Yes (for remove bank, emergency pause, parameter changes)     |
| ---                       | ---                                                                   | ---                                                                                    | ---                                                                                                          | ---                                                           |
| Key Custodian             | (new, previously part of Notary Cluster Admin)                        | Manage HSM, rotate notary keys, backup keys                                            | Cannot operate notary service directly. Cannot sign notarizations.                                           | Yes (dual control with Notary Cluster Admin for key rotation) |
| ---                       | ---                                                                   | ---                                                                                    | ---                                                                                                          | ---                                                           |
| Compliance Auditor (VSYS) | (new)                                                                 | Read‑only access to notary audit logs, network change logs, bank notification history  | Cannot modify anything. Cannot see transaction content.                                                      | No                                                            |
| ---                       | ---    

## **2\. How They Apply**

### **2.1 Notary Cluster Admin**

- Still exists as a technical role inside VSYS.
- Controls notary worker nodes, load balancing, database backups, software updates.
- Key rotation now done unilaterally by VSYS, but with mandatory 7‑day notice to banks (per ACC‑03).
- Accountability: All cluster admin actions (restart, reconfig, key rotation) are logged to the immutable audit log visible to banks.

### **2.2 Notary Consensus Operator**

- Still exists as the role that actually signs notarizations.
- This is a rotational operational role - no decision‑making power.
- The operator cannot see transaction content (non‑validating notary).
- Accountability: Every notarization is logged with timestamp and transaction ID. Banks can verify signatures.

### **2.3 Consortium Governance Admin (now Consortium Operator Admin)**

- Merges the old governance role with the network map and permissioning admin functions.
- Makes all unilateral decisions:
  - Add new bank → permissioning + network map update
  - Remove a bank → 2‑person rule at VSYS, immediate notification
  - Change consortium rules (e.g., max transaction size) → logged, banks notified
  - Emergency pause → 2‑person rule, instant alert
- No veto or voting from banks. However, banks can choose to leave the consortium if they disagree with a change (exit clause in legal agreement).

### \*\*


2.4 How This Satisfies Banks Despite No Voting\*\*

Banks accept this model because transparency and auditability replace veto power:

- All Consortium Operator Admin actions are immutably logged and visible to every bank in real time.
- Banks can run audit nodes that verify notary behavior independently.
- VSYS commits contractually to never change the notary to "validating" (which would expose transaction data).
- Emergency actions trigger instant alerts - banks can respond off‑chain (e.g., legal action, public disclosure).
- Annual third‑party security audits of VSYS's RBAC and notary infrastructure are shared with banks.

Thus, the three roles still apply - they are just internalised within VSYS with stronger transparency controls.