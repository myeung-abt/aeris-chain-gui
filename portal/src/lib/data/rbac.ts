export type UserStatus = "active" | "disabled" | "pending";

export type EndpointAccess = "read" | "write";

export interface ApiEndpoint {
  id: string;
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
  label: string;
  access: EndpointAccess;
  riskTier: "low" | "medium" | "high";
}

export interface Role {
  id: string;
  name: string;
  description: string;
  isSystem: boolean;
  endpointIds: string[];
}

export interface Group {
  id: string;
  name: string;
  parentId: string | null;
  inheritedRoleIds: string[];
  memberCount: number;
}

export interface User {
  id: string;
  displayName: string;
  email: string;
  status: UserStatus;
  mfaEnabled: boolean;
  lastLoginAt: string;
  groupIds: string[];
  directRoleIds: string[];
  denyEndpointIds: string[];
}

export interface ApiKey {
  id: string;
  name: string;
  prefix: string;
  roleIds: string[];
  createdAt: string;
  expiresAt: string | null;
  lastUsedAt: string | null;
  status: "active" | "revoked";
}

export interface AuditEvent {
  id: string;
  at: string;
  actor: string;
  action: string;
  target: string;
  detail: string;
  severity: "info" | "warning" | "critical";
}

export const ENDPOINTS: ApiEndpoint[] = [
  {
    id: "ep-users-list",
    method: "GET",
    path: "/api/v1/users",
    label: "List users",
    access: "read",
    riskTier: "low",
  },
  {
    id: "ep-users-write",
    method: "POST",
    path: "/api/v1/users",
    label: "Create user",
    access: "write",
    riskTier: "high",
  },
  {
    id: "ep-roles-assign",
    method: "POST",
    path: "/api/v1/users/{id}/roles",
    label: "Assign roles to user",
    access: "write",
    riskTier: "high",
  },
  {
    id: "ep-vnode-create",
    method: "POST",
    path: "/api/v1/virtual-nodes",
    label: "Create virtual node",
    access: "write",
    riskTier: "high",
  },
  {
    id: "ep-vnode-update",
    method: "PATCH",
    path: "/api/v1/virtual-nodes/{id}",
    label: "Update virtual node",
    access: "write",
    riskTier: "medium",
  },
  {
    id: "ep-cpi-upload",
    method: "POST",
    path: "/api/v1/cpis",
    label: "Upload CPI package",
    access: "write",
    riskTier: "high",
  },
  {
    id: "ep-flow-execute",
    method: "POST",
    path: "/api/v1/flows/{id}/execute",
    label: "Execute flow on vnode",
    access: "write",
    riskTier: "high",
  },
  {
    id: "ep-vault-sync",
    method: "POST",
    path: "/api/v1/vaults/sync",
    label: "Sync vault",
    access: "write",
    riskTier: "medium",
  },
  {
    id: "ep-compliance-query",
    method: "GET",
    path: "/api/v1/compliance/vault",
    label: "Query vault (compliance)",
    access: "read",
    riskTier: "medium",
  },
  {
    id: "ep-health",
    method: "GET",
    path: "/api/v1/health",
    label: "Node health",
    access: "read",
    riskTier: "low",
  },
];

export const ROLES: Role[] = [
  {
    id: "role-user-admin",
    name: "UserAdminRole",
    description: "Create users, roles, permissions; assign roles.",
    isSystem: true,
    endpointIds: [
      "ep-users-list",
      "ep-users-write",
      "ep-roles-assign",
      "ep-health",
    ],
  },
  {
    id: "role-vnode-creator",
    name: "VNodeCreatorRole",
    description: "Upload CPIs; create and update virtual nodes.",
    isSystem: true,
    endpointIds: [
      "ep-vnode-create",
      "ep-vnode-update",
      "ep-cpi-upload",
      "ep-health",
    ],
  },
  {
    id: "role-aeris-dev",
    name: "AerisDeveloperRole",
    description: "Reset virtual nodes, sync vaults, change node state.",
    isSystem: true,
    endpointIds: [
      "ep-vnode-update",
      "ep-vault-sync",
      "ep-health",
    ],
  },
  {
    id: "role-flow-exec",
    name: "FlowExecutorRole",
    description: "Execute flows on specified virtual nodes.",
    isSystem: true,
    endpointIds: ["ep-flow-execute", "ep-health"],
  },
  {
    id: "role-compliance",
    name: "ComplianceOfficerRole",
    description: "Read-only access to vault and history within bank data.",
    isSystem: false,
    endpointIds: ["ep-compliance-query", "ep-users-list", "ep-health"],
  },
  {
    id: "role-monitor",
    name: "MonitorRole",
    description: "Observe node health and network status.",
    isSystem: false,
    endpointIds: ["ep-health"],
  },
  {
    id: "role-cross-chain",
    name: "CrossChainTrader",
    description: "Cross-chain trading flows; time-bound in production.",
    isSystem: false,
    endpointIds: ["ep-flow-execute", "ep-compliance-query", "ep-health"],
  },
];

export const GROUPS: Group[] = [
  {
    id: "grp-traders",
    name: "CIMB_Traders",
    parentId: null,
    inheritedRoleIds: ["role-flow-exec", "role-cross-chain"],
    memberCount: 12,
  },
  {
    id: "grp-compliance",
    name: "CIMB_Compliance",
    parentId: null,
    inheritedRoleIds: ["role-compliance"],
    memberCount: 6,
  },
  {
    id: "grp-devops",
    name: "CIMB_DevOps",
    parentId: null,
    inheritedRoleIds: ["role-vnode-creator", "role-aeris-dev"],
    memberCount: 5,
  },
];

export const USERS: User[] = [
  {
    id: "usr-001",
    displayName: "Aisha Rahman",
    email: "aisha.rahman@cimb.internal",
    status: "active",
    mfaEnabled: true,
    lastLoginAt: "2026-04-15T08:12:00Z",
    groupIds: [],
    directRoleIds: ["role-user-admin"],
    denyEndpointIds: [],
  },
  {
    id: "usr-002",
    displayName: "Daniel Lee",
    email: "daniel.lee@cimb.internal",
    status: "active",
    mfaEnabled: true,
    lastLoginAt: "2026-04-14T16:40:00Z",
    groupIds: ["grp-traders"],
    directRoleIds: [],
    denyEndpointIds: [],
  },
  {
    id: "usr-003",
    displayName: "Priya Nair",
    email: "priya.nair@cimb.internal",
    status: "active",
    mfaEnabled: false,
    lastLoginAt: "2026-04-15T01:05:00Z",
    groupIds: ["grp-compliance"],
    directRoleIds: [],
    denyEndpointIds: [],
  },
  {
    id: "usr-004",
    displayName: "Marcus Tan",
    email: "marcus.tan@cimb.internal",
    status: "disabled",
    mfaEnabled: true,
    lastLoginAt: "2026-03-02T09:00:00Z",
    groupIds: ["grp-devops"],
    directRoleIds: [],
    denyEndpointIds: ["ep-flow-execute"],
  },
];

export const API_KEYS: ApiKey[] = [
  {
    id: "key-001",
    name: "Treasury batch runner",
    prefix: "ac_live_8f3a",
    roleIds: ["role-flow-exec"],
    createdAt: "2026-01-10T10:00:00Z",
    expiresAt: "2027-01-10T10:00:00Z",
    lastUsedAt: "2026-04-15T07:55:00Z",
    status: "active",
  },
  {
    id: "key-002",
    name: "Legacy reporting (revoked)",
    prefix: "ac_live_1d9c",
    roleIds: ["role-compliance"],
    createdAt: "2025-06-01T08:00:00Z",
    expiresAt: null,
    lastUsedAt: "2026-02-11T12:00:00Z",
    status: "revoked",
  },
];

export const AUDIT_EVENTS: AuditEvent[] = [
  {
    id: "aud-001",
    at: "2026-04-15T08:30:00Z",
    actor: "aisha.rahman@cimb.internal",
    action: "role.assign",
    target: "daniel.lee@cimb.internal",
    detail: "Added FlowExecutorRole via group CIMB_Traders",
    severity: "info",
  },
  {
    id: "aud-002",
    at: "2026-04-15T07:10:00Z",
    actor: "aisha.rahman@cimb.internal",
    action: "apikey.create",
    target: "Treasury batch runner",
    detail: "Issued key with roles: FlowExecutorRole",
    severity: "warning",
  },
  {
    id: "aud-003",
    at: "2026-04-14T22:01:00Z",
    actor: "system",
    action: "auth.deny",
    target: "/api/v1/flows/fx-001/execute",
    detail: "Denied: missing FlowExecutorRole (401)",
    severity: "info",
  },
  {
    id: "aud-004",
    at: "2026-04-14T18:44:00Z",
    actor: "aisha.rahman@cimb.internal",
    action: "user.disable",
    target: "marcus.tan@cimb.internal",
    detail: "Offboarding — SoD review ticket SOC-4412",
    severity: "critical",
  },
];

export function getRoleById(id: string): Role | undefined {
  return ROLES.find((r) => r.id === id);
}

export function getUserById(id: string): User | undefined {
  return USERS.find((u) => u.id === id);
}

export function getGroupById(id: string): Group | undefined {
  return GROUPS.find((g) => g.id === id);
}

export function endpointsForRole(role: Role): ApiEndpoint[] {
  return ENDPOINTS.filter((e) => role.endpointIds.includes(e.id));
}

export function effectiveRolesForUser(user: User): Role[] {
  const fromGroups = user.groupIds.flatMap((gid) => {
    const g = getGroupById(gid);
    if (!g) return [];
    return g.inheritedRoleIds.map((rid) => getRoleById(rid)).filter(Boolean) as Role[];
  });
  const direct = user.directRoleIds
    .map((rid) => getRoleById(rid))
    .filter(Boolean) as Role[];
  const map = new Map<string, Role>();
  for (const r of [...fromGroups, ...direct]) map.set(r.id, r);
  return [...map.values()];
}

export function countWriteEndpointsForRole(role: Role): number {
  return role.endpointIds.filter((id) => {
    const ep = ENDPOINTS.find((e) => e.id === id);
    return ep?.access === "write";
  }).length;
}
