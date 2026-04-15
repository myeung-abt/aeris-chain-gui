/** Mock types and fixtures for the VSYS consortium operator console (design-time). */

export type AuditCategory =
  | "notary_consensus"
  | "cluster_admin"
  | "consortium_governance"
  | "portal_access"
  | "bank_notification"
  | "security";

export type Severity = "info" | "warning" | "critical";

export interface AuditEvent {
  id: string;
  at: string;
  actor: string;
  actorRole: string;
  category: AuditCategory;
  action: string;
  target: string;
  detail: string;
  severity: Severity;
  correlationId: string;
  /** Model: banks can see the same immutable line in their audit mirror. */
  visibleToMemberBanks: boolean;
}

export interface Incident {
  id: string;
  title: string;
  status: "open" | "acknowledged" | "resolved";
  severity: Severity;
  openedAt: string;
  summary: string;
  linkedAuditIds: string[];
}

export interface NotaryWorker {
  id: string;
  region: string;
  version: string;
  status: "healthy" | "degraded" | "down";
  queueDepth: number;
  lastHeartbeatAt: string;
}

export interface ConsortiumMember {
  id: string;
  shortName: string;
  status: "active" | "suspended" | "exiting";
  onboardedAt: string;
  networkMapVersion: string;
}

/** Where this change sits as we move from single-bank private phase to shared consortium rail. */
export type GovernancePillar =
  | "migration_from_private_phase"
  | "membership_and_permissioning"
  | "network_map_and_relay"
  | "policy_limits_and_economics"
  | "protocol_and_release"
  | "emergency_and_continuity";

/**
 * Pre-defined governance event kinds — stable across UI and audit logs.
 * Use `instanceSummary` on each queue row for the specific target (version, bank code, etc.).
 */
export type GovernanceEventType =
  | "governance_contract_timelock_cutover"
  | "runbook_private_phase_archival"
  | "verifier_event_schema_alignment"
  | "member_bank_onboard"
  | "partner_whitelist_revoke"
  | "mtls_trust_bundle_rotation"
  | "network_map_publish"
  | "bridge_escrow_policy_update"
  | "relay_network_parameter"
  | "fee_schedule_change"
  | "edge_gateway_limits"
  | "binary_allowlist_pin"
  | "binary_reject_pipeline"
  | "emergency_pause_playbook_update"
  | "dr_traffic_shift";

export const GOVERNANCE_EVENT_META: Record<
  GovernanceEventType,
  { label: string; auditAction: string; description: string }
> = {
  governance_contract_timelock_cutover: {
    label: "Governance contract timelock cutover",
    auditAction: "governance.contract_timelock",
    description:
      "Wire consortium governance contract with timelock; on-chain events for membership and fee-class changes.",
  },
  runbook_private_phase_archival: {
    label: "Runbook archival (private-phase)",
    auditAction: "governance.runbook_phase_migration",
    description:
      "Retire single-owner private-chain operator patterns from shared-rail runbooks; align DR and incident taxonomy with consortium topology.",
  },
  verifier_event_schema_alignment: {
    label: "Verifier event schema alignment",
    auditAction: "governance.verifier_schema",
    description:
      "Align bank audit/verifier nodes to relay commitment and bridge event schemas (e.g. D2/D8/D9 classes).",
  },
  member_bank_onboard: {
    label: "Member bank onboard",
    auditAction: "governance.member_onboard",
    description:
      "Add a bank to permissioning, network map draft, quotas, and notification hooks — no vault access.",
  },
  partner_whitelist_revoke: {
    label: "Partner whitelist revoke",
    auditAction: "governance.whitelist_revoke",
    description:
      "Remove or suspend non-bank integration partners from consortium ingress / API allowlists.",
  },
  mtls_trust_bundle_rotation: {
    label: "mTLS trust bundle rotation",
    auditAction: "governance.mtls_trust_rotation",
    description:
      "Rotate member CA material and published trust bundles for mutual TLS across the shared rail.",
  },
  network_map_publish: {
    label: "Network map publish",
    auditAction: "governance.network_map_publish",
    description:
      "Publish a new network map version: notary pools, relay endpoints, observer routes, bridge refs.",
  },
  bridge_escrow_policy_update: {
    label: "Bridge escrow policy update",
    auditAction: "governance.bridge_escrow_policy",
    description:
      "Change bridge governance contract parameters such as escrow timeouts and settlement windows.",
  },
  relay_network_parameter: {
    label: "Relay network parameter",
    auditAction: "governance.network_parameter",
    description:
      "Adjust consortium-wide limits on the relay (batch size, throughput caps, etc.).",
  },
  fee_schedule_change: {
    label: "Fee schedule change",
    auditAction: "governance.fee_schedule",
    description:
      "Change cross-chain or notary fee splits and surcharge policy for the shared rail.",
  },
  edge_gateway_limits: {
    label: "Edge gateway limits",
    auditAction: "governance.edge_limits",
    description:
      "Set global max message size, body limits, or rate limits on relay/notary edge gateways.",
  },
  binary_allowlist_pin: {
    label: "Binary allowlist pin",
    auditAction: "governance.binary_allowlist",
    description:
      "Pin approved client binary hash for notary or relay workers in production pools.",
  },
  binary_reject_pipeline: {
    label: "Binary reject (pipeline)",
    auditAction: "governance.binary_reject",
    description:
      "Record rejection of an unapproved or failed-signature build in CI/CD before prod.",
  },
  emergency_pause_playbook_update: {
    label: "Emergency pause playbook update",
    auditAction: "governance.emergency_playbook",
    description:
      "Update dual-control runbooks for notary-global or relay pause; webhook and audit correlation requirements.",
  },
  dr_traffic_shift: {
    label: "DR traffic shift",
    auditAction: "governance.dr_traffic_shift",
    description:
      "Planned or exercise traffic shift between notary regions or standby pools for continuity testing.",
  },
};

export function governanceEventLabel(eventType: GovernanceEventType): string {
  return GOVERNANCE_EVENT_META[eventType].label;
}

export function governanceEventAuditAction(eventType: GovernanceEventType): string {
  return GOVERNANCE_EVENT_META[eventType].auditAction;
}

export interface GovernanceChange {
  id: string;
  pillar: GovernancePillar;
  /** Pre-defined kind — primary way to recognise what governance is changing. */
  eventType: GovernanceEventType;
  /** One-line specifics (target version, bank code, parameter name, etc.). */
  instanceSummary: string;
  requestedBy: string;
  requestedAt: string;
  state: "draft" | "pending_second_approval" | "approved" | "applied" | "rejected";
  requiresTwoPerson: boolean;
  evidenceTicket: string;
  detail: string;
  /** Short line for tables / cards (e.g. which banks or which subsystem). */
  impactSummary: string;
  /** ISO time when change takes effect, or null if TBD / immediate on apply. */
  effectiveAt: string | null;
  /** Explicit tie to retiring bank-only control planes (validators on bank chain, etc.). */
  legacyPrivatePhaseNote?: string;
}

export const GOVERNANCE_PILLAR_ORDER: GovernancePillar[] = [
  "migration_from_private_phase",
  "membership_and_permissioning",
  "network_map_and_relay",
  "policy_limits_and_economics",
  "protocol_and_release",
  "emergency_and_continuity",
];

export const GOVERNANCE_PILLAR_META: Record<
  GovernancePillar,
  { title: string; description: string }
> = {
  migration_from_private_phase: {
    title: "Migration from private-bank phase",
    description:
      "Programme work to shift authority to consortium contracts, relay visibility, and shared notary policy — bank-only validator governance moves off this queue.",
  },
  membership_and_permissioning: {
    title: "Membership & permissioning",
    description:
      "Onboard / suspend / exit banks, consortium whitelist, mTLS trust anchors, and org-level API permissioning for the shared rail.",
  },
  network_map_and_relay: {
    title: "Network map & relay",
    description:
      "Published topology for banks and observers: notary pools, relay ingress, bridge contract refs, BNM aggregate endpoints.",
  },
  policy_limits_and_economics: {
    title: "Policy, limits & economics",
    description:
      "Cross-chain batch sizes, max message size, rate policies, fee schedules, and settlement windows that apply consortium-wide.",
  },
  protocol_and_release: {
    title: "Protocol & release posture",
    description:
      "Approved notary / relay client versions, activation heights, and rejection of unapproved binaries across VSYS-operated nodes.",
  },
  emergency_and_continuity: {
    title: "Emergency & continuity",
    description:
      "Pause / resume, circuit breakers, DR failover of notary pools — always dual-control and bank-visible in audit.",
  },
};

export const AUDIT_EVENTS: AuditEvent[] = [
  {
    id: "aev-1001",
    at: "2026-04-15T09:14:22Z",
    actor: "notary-worker-03",
    actorRole: "NotaryConsensusOperator",
    category: "notary_consensus",
    action: "notary.sign",
    target: "batch-9f2c",
    detail:
      "Notarized input state refs (IDs only); no transaction content stored at notary.",
    severity: "info",
    correlationId: "cr-44190",
    visibleToMemberBanks: true,
  },
  {
    id: "aev-1002",
    at: "2026-04-15T08:55:01Z",
    actor: "svc-notary-cluster",
    actorRole: "NotaryClusterAdmin",
    category: "cluster_admin",
    action: "cluster.rolling_restart",
    target: "notary-pool-asia",
    detail: "Rolling restart completed; pre-notice ACC-03 satisfied; banks notified.",
    severity: "warning",
    correlationId: "cr-44188",
    visibleToMemberBanks: true,
  },
  {
    id: "aev-1003",
    at: "2026-04-15T08:12:00Z",
    actor: "j.ong@vsys.internal",
    actorRole: "ConsortiumOperatorAdmin",
    category: "consortium_governance",
    action: "governance.network_parameter",
    target: "max_cross_chain_units",
    detail: "Parameter change approved under 2-person rule; effective height 12_884_100.",
    severity: "warning",
    correlationId: "cr-44170",
    visibleToMemberBanks: true,
  },
  {
    id: "aev-1004",
    at: "2026-04-14T22:40:00Z",
    actor: "m.lee@vsys.internal",
    actorRole: "ComplianceAuditorVSYS",
    category: "portal_access",
    action: "portal.audit_export",
    target: "export-job-8821",
    detail: "CSV export of governance slice (90d); no vault or PII columns.",
    severity: "info",
    correlationId: "cr-44102",
    visibleToMemberBanks: false,
  },
  {
    id: "aev-1005",
    at: "2026-04-14T19:02:11Z",
    actor: "notifications@vsys.internal",
    actorRole: "System",
    category: "bank_notification",
    action: "notify.key_rotation_window",
    target: "CIMB",
    detail: "7-day advance notice for scheduled notary key rotation (policy ACC-03).",
    severity: "info",
    correlationId: "cr-44090",
    visibleToMemberBanks: true,
  },
  {
    id: "aev-1006",
    at: "2026-04-14T11:03:00Z",
    actor: "edge-gateway",
    actorRole: "System",
    category: "security",
    action: "auth.rate_limit",
    target: "/v1/notary/submit",
    detail: "Burst throttled; no signing keys touched.",
    severity: "warning",
    correlationId: "cr-44055",
    visibleToMemberBanks: true,
  },
  {
    id: "aev-1007",
    at: "2026-04-13T16:20:00Z",
    actor: "s.koh@vsys.internal",
    actorRole: "ConsortiumOperatorAdmin",
    category: "consortium_governance",
    action: "governance.emergency_pause",
    target: "notary-global",
    detail: "Emergency pause invoked (2-person); instant alerts dispatched to member banks.",
    severity: "critical",
    correlationId: "cr-43910",
    visibleToMemberBanks: true,
  },
];

export const INCIDENTS: Incident[] = [
  {
    id: "inc-01",
    title: "Elevated notary queue depth — APAC",
    status: "acknowledged",
    severity: "warning",
    openedAt: "2026-04-15T07:30:00Z",
    summary: "Queue depth > p95 for 15m; no signing failures.",
    linkedAuditIds: ["aev-1002"],
  },
  {
    id: "inc-02",
    title: "Emergency pause drill (recorded)",
    status: "resolved",
    severity: "critical",
    openedAt: "2026-04-13T16:18:00Z",
    summary: "Coordinated pause/resume; post-incident review attached to ticket SOC-9921.",
    linkedAuditIds: ["aev-1007"],
  },
];

export function getIncidentById(id: string): Incident | undefined {
  return INCIDENTS.find((i) => i.id === id);
}

export const NOTARY_WORKERS: NotaryWorker[] = [
  {
    id: "nw-asia-1",
    region: "ap-southeast-1",
    version: "notaryd 2.14.1",
    status: "healthy",
    queueDepth: 42,
    lastHeartbeatAt: "2026-04-15T09:18:00Z",
  },
  {
    id: "nw-asia-2",
    region: "ap-southeast-1",
    version: "notaryd 2.14.1",
    status: "healthy",
    queueDepth: 38,
    lastHeartbeatAt: "2026-04-15T09:17:58Z",
  },
  {
    id: "nw-eu-1",
    region: "eu-central-1",
    version: "notaryd 2.14.0",
    status: "degraded",
    queueDepth: 210,
    lastHeartbeatAt: "2026-04-15T09:16:40Z",
  },
];

export const CONSORTIUM_MEMBERS: ConsortiumMember[] = [
  {
    id: "cimb",
    shortName: "CIMB",
    status: "active",
    onboardedAt: "2025-06-01T00:00:00Z",
    networkMapVersion: "nm-2026.04.01",
  },
  {
    id: "maybank",
    shortName: "Maybank",
    status: "active",
    onboardedAt: "2025-08-12T00:00:00Z",
    networkMapVersion: "nm-2026.04.01",
  },
];

export const GOVERNANCE_QUEUE: GovernanceChange[] = [
  {
    id: "gc-mig-01",
    pillar: "migration_from_private_phase",
    eventType: "governance_contract_timelock_cutover",
    instanceSummary: "v1 timelock · effective 2026-04-22 UTC",
    requestedBy: "consortium-migration@vsys.internal",
    requestedAt: "2026-04-10T09:00:00Z",
    state: "approved",
    requiresTwoPerson: true,
    evidenceTicket: "MIG-1201",
    detail:
      "Timelock wired to Consortium Governance Admin actions; on-chain events for add/remove bank and fee changes. Banks retain read-only audit mirrors.",
    impactSummary: "All member banks · relay + notary config bundles",
    effectiveAt: "2026-04-22T00:00:00Z",
    legacyPrivatePhaseNote:
      "Replaces ad-hoc CIMB-only governance contract calls for shared parameters; bank-side validator set control stays with each bank, not this queue.",
  },
  {
    id: "gc-mig-02",
    pillar: "migration_from_private_phase",
    eventType: "runbook_private_phase_archival",
    instanceSummary: "NOC runbooks · notary/relay-first taxonomy",
    requestedBy: "s.koh@vsys.internal",
    requestedAt: "2026-04-08T14:30:00Z",
    state: "applied",
    requiresTwoPerson: false,
    evidenceTicket: "MIG-1188",
    detail:
      "Runbooks now default to consortium topology; private-phase DR drills archived. Incident types renamed to notary-pool / relay-first.",
    impactSummary: "VSYS NOC documentation only",
    effectiveAt: "2026-04-08T15:00:00Z",
    legacyPrivatePhaseNote:
      "Explicitly retires Phase 1–2 wording where CIMB held 100% governance keys for the shared rail; member banks rely on transparency + exit clauses instead.",
  },
  {
    id: "gc-mig-03",
    pillar: "migration_from_private_phase",
    eventType: "verifier_event_schema_alignment",
    instanceSummary: "D2/D8/D9 · CIMB & Maybank verifiers",
    requestedBy: "m.lee@vsys.internal",
    requestedAt: "2026-04-12T11:20:00Z",
    state: "pending_second_approval",
    requiresTwoPerson: true,
    evidenceTicket: "MIG-1194",
    detail:
      "Each bank verifier subscribes to relay commitments + bridge governance events; hashes only where policy requires privacy.",
    impactSummary: "CIMB, Maybank verifier connectors",
    effectiveAt: null,
    legacyPrivatePhaseNote:
      "Moves assurance from “trust single bank node” to “verify consortium rail + own side-chain” dual posture.",
  },
  {
    id: "gc-mem-01",
    pillar: "membership_and_permissioning",
    eventType: "member_bank_onboard",
    instanceSummary: "RHB · draft permissioning + map nm-next",
    requestedBy: "j.ong@vsys.internal",
    requestedAt: "2026-04-15T07:45:00Z",
    state: "draft",
    requiresTwoPerson: true,
    evidenceTicket: "ONB-2201",
    detail:
      "Issue org certs, relay ACLs, notary submission quota profile, and secure-portal webhook for governance notifications. Legal sign-off attached.",
    impactSummary: "New member: RHB · whitelist + map v-next",
    effectiveAt: null,
  },
  {
    id: "gc-mem-02",
    pillar: "membership_and_permissioning",
    eventType: "partner_whitelist_revoke",
    instanceSummary: "Partner PID-9912 · relay ingress only",
    requestedBy: "security@vsys.internal",
    requestedAt: "2026-04-14T18:00:00Z",
    state: "pending_second_approval",
    requiresTwoPerson: true,
    evidenceTicket: "SEC-9031",
    detail:
      "Partner offboarding; consortium whitelist entries revoked before map publish. No access to bank vault APIs.",
    impactSummary: "Partner org PID-9912 · relay ingress only",
    effectiveAt: null,
  },
  {
    id: "gc-mem-03",
    pillar: "membership_and_permissioning",
    eventType: "mtls_trust_bundle_rotation",
    instanceSummary: "Member CAs · staged per bank window",
    requestedBy: "automation@vsys.internal",
    requestedAt: "2026-04-13T09:15:00Z",
    state: "applied",
    requiresTwoPerson: true,
    evidenceTicket: "CHG-88110",
    detail:
      "Staged rollout per bank maintenance window; pre-notice ACC-03 satisfied. All handshakes logged under cluster_admin + governance categories.",
    impactSummary: "All active members",
    effectiveAt: "2026-04-13T12:00:00Z",
  },
  {
    id: "gc-net-01",
    pillar: "network_map_and_relay",
    eventType: "network_map_publish",
    instanceSummary: "nm-2026.04.15 · EU standby pool + relay DNS",
    requestedBy: "automation@vsys.internal",
    requestedAt: "2026-04-15T06:00:00Z",
    state: "approved",
    requiresTwoPerson: false,
    evidenceTicket: "NM-4410",
    detail:
      "Adds EU standby notary pool DNS; bridge contract refs unchanged. Observers receive aggregate-only BNM route per D11 matrix.",
    impactSummary: "Public map + member verifier configs",
    effectiveAt: "2026-04-16T00:00:00Z",
  },
  {
    id: "gc-net-02",
    pillar: "network_map_and_relay",
    eventType: "bridge_escrow_policy_update",
    instanceSummary: "BGC · D8/D9 escrow timeout harmonisation",
    requestedBy: "j.ong@vsys.internal",
    requestedAt: "2026-04-11T16:40:00Z",
    state: "applied",
    requiresTwoPerson: true,
    evidenceTicket: "BGC-310",
    detail:
      "Single timeout policy for D8/D9 settlement class; banks notified. Does not expose counterparty identity beyond agreed redaction.",
    impactSummary: "Relay chain BGC · all trading pairs",
    effectiveAt: "2026-04-12T00:00:00Z",
  },
  {
    id: "gc-pol-01",
    pillar: "policy_limits_and_economics",
    eventType: "relay_network_parameter",
    instanceSummary: "max_cross_chain_units",
    requestedBy: "j.ong@vsys.internal",
    requestedAt: "2026-04-15T08:00:00Z",
    state: "pending_second_approval",
    requiresTwoPerson: true,
    evidenceTicket: "CHG-88421",
    detail:
      "Throughput uplift for peak FX windows; requires second approver and post-apply bank-visible audit line (governance.network_parameter).",
    impactSummary: "Relay policy · all members",
    effectiveAt: null,
  },
  {
    id: "gc-pol-02",
    pillar: "policy_limits_and_economics",
    eventType: "fee_schedule_change",
    instanceSummary: "v3 notary + relay split (rejected)",
    requestedBy: "finance-ops@vsys.internal",
    requestedAt: "2026-04-09T10:00:00Z",
    state: "rejected",
    requiresTwoPerson: true,
    evidenceTicket: "FIN-771",
    detail:
      "Rejected after member feedback — split unfair vs Maybank inbound volume. Superseded by FIN-772 draft (not yet filed).",
    impactSummary: "Would have affected all D8 initiators",
    effectiveAt: null,
  },
  {
    id: "gc-pol-03",
    pillar: "policy_limits_and_economics",
    eventType: "edge_gateway_limits",
    instanceSummary: "max RPC body · all edge regions",
    requestedBy: "platform@vsys.internal",
    requestedAt: "2026-04-07T08:30:00Z",
    state: "applied",
    requiresTwoPerson: false,
    evidenceTicket: "CHG-88002",
    detail:
      "Defence-in-depth against oversized payloads; applied with zero member downtime.",
    impactSummary: "Edge gateways · all regions",
    effectiveAt: "2026-04-07T09:00:00Z",
  },
  {
    id: "gc-pro-01",
    pillar: "protocol_and_release",
    eventType: "binary_allowlist_pin",
    instanceSummary: "notaryd 2.14.2 · hash pin APAC+EU",
    requestedBy: "release@vsys.internal",
    requestedAt: "2026-04-14T13:00:00Z",
    state: "pending_second_approval",
    requiresTwoPerson: true,
    evidenceTicket: "REL-902",
    detail:
      "Binary hash pinned in allowlist; rolling restart playbook attached. Non-validating notary policy unchanged (contractual).",
    impactSummary: "APAC + EU notary workers",
    effectiveAt: null,
    legacyPrivatePhaseNote:
      "Validator client approval for bank-owned side-chains remains each bank’s responsibility — this item is consortium notary only.",
  },
  {
    id: "gc-pro-02",
    pillar: "protocol_and_release",
    eventType: "binary_reject_pipeline",
    instanceSummary: "relay 1.9.0-rc2 · staging CI gate",
    requestedBy: "ci-governance@vsys.internal",
    requestedAt: "2026-04-06T17:10:00Z",
    state: "applied",
    requiresTwoPerson: false,
    evidenceTicket: "REL-880",
    detail:
      "Pipeline gate failed signature check; no prod impact. Logged for auditor trail.",
    impactSummary: "Staging relay only",
    effectiveAt: "2026-04-06T17:15:00Z",
  },
  {
    id: "gc-emg-01",
    pillar: "emergency_and_continuity",
    eventType: "emergency_pause_playbook_update",
    instanceSummary: "v4 · notary-global scope + webhooks",
    requestedBy: "resilience@vsys.internal",
    requestedAt: "2026-04-05T12:00:00Z",
    state: "applied",
    requiresTwoPerson: true,
    evidenceTicket: "EMG-14",
    detail:
      "Dual-control invocation path tested; instant bank webhooks + audit correlation IDs mandatory.",
    impactSummary: "Runbooks + automation hooks",
    effectiveAt: "2026-04-05T14:00:00Z",
  },
  {
    id: "gc-emg-02",
    pillar: "emergency_and_continuity",
    eventType: "dr_traffic_shift",
    instanceSummary: "EU pool · 25% active traffic (exercise)",
    requestedBy: "s.koh@vsys.internal",
    requestedAt: "2026-04-15T03:00:00Z",
    state: "draft",
    requiresTwoPerson: true,
    evidenceTicket: "DR-2044",
    detail:
      "Planned exercise after APAC latency spike; traffic shift reversible. Member notification template pre-filled.",
    impactSummary: "Notary pool traffic split",
    effectiveAt: null,
  },
];

export function governanceChangesByPillar(
  pillar: GovernancePillar,
): GovernanceChange[] {
  return GOVERNANCE_QUEUE.filter((g) => g.pillar === pillar);
}

export function getGovernanceChangeById(id: string): GovernanceChange | undefined {
  return GOVERNANCE_QUEUE.find((g) => g.id === id);
}

/** Short label for list tables */
export function governancePillarShortLabel(pillar: GovernancePillar): string {
  const map: Record<GovernancePillar, string> = {
    migration_from_private_phase: "Migration",
    membership_and_permissioning: "Membership",
    network_map_and_relay: "Network map",
    policy_limits_and_economics: "Policy / fees",
    protocol_and_release: "Protocol",
    emergency_and_continuity: "Emergency",
  };
  return map[pillar];
}

/**
 * How many approval slots are already satisfied by the mocked server state
 * (detail page client starts from here for extra approvals in UI demo).
 */
export function initialApprovalSlotsFilled(
  state: GovernanceChange["state"],
  requiresTwoPerson: boolean,
): number {
  const required = requiresTwoPerson ? 2 : 1;
  if (state === "rejected" || state === "applied") return required;
  if (state === "approved") return required;
  if (requiresTwoPerson && state === "pending_second_approval") return 1;
  return 0;
}

export function categoryLabel(c: AuditCategory): string {
  const map: Record<AuditCategory, string> = {
    notary_consensus: "Notary consensus",
    cluster_admin: "Cluster admin",
    consortium_governance: "Consortium governance",
    portal_access: "Portal access",
    bank_notification: "Bank notification",
    security: "Security",
  };
  return map[c];
}

export type BadgeTone = "error" | "warning" | "neutral";

export function severityToBadgeTone(s: Severity): BadgeTone {
  if (s === "critical") return "error";
  if (s === "warning") return "warning";
  return "neutral";
}
