"use client";

import { useMemo, useState } from "react";
import type { GovernanceChange } from "@/lib/data/vsys-console";
import { initialApprovalSlotsFilled } from "@/lib/data/vsys-console";

type Props = {
  governanceId: string;
  serverState: GovernanceChange["state"];
  requiresTwoPerson: boolean;
};

function approvalsRequired(requiresTwoPerson: boolean) {
  return requiresTwoPerson ? 2 : 1;
}

export function GovernanceMultiApproval({
  governanceId,
  serverState,
  requiresTwoPerson,
}: Props) {
  const required = approvalsRequired(requiresTwoPerson);
  const baseline = useMemo(
    () => initialApprovalSlotsFilled(serverState, requiresTwoPerson),
    [serverState, requiresTwoPerson],
  );
  const [extra, setExtra] = useState(0);

  const closed = serverState === "applied" || serverState === "rejected";
  const completed = Math.min(required, baseline + extra);
  const canRecordMore = !closed && baseline + extra < required;
  const showSessionSuccess =
    extra > 0 && baseline + extra >= required && !closed;

  function recordApproval() {
    if (!canRecordMore) return;
    setExtra((e) => e + 1);
  }

  if (closed) {
    return (
      <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-700">
        <p className="font-medium text-gray-900">No approvals available</p>
        <p className="mt-1">
          This change is <span className="font-mono">{serverState}</span> in the mock dataset.
          Open a draft or pending item to try the approval flow.
        </p>
      </div>
    );
  }

  if (serverState === "approved" && baseline >= required) {
    return (
      <div className="rounded-xl border border-indigo-200 bg-indigo-50/80 p-4 text-sm text-indigo-950">
        <p className="font-semibold">
          {requiresTwoPerson
            ? "Dual control already satisfied (mock state)"
            : "Approval already recorded (mock state)"}
        </p>
        <p className="mt-1">
          Next step is <strong>apply via change pipeline</strong> — not implemented in this
          prototype. Id: <span className="font-mono">{governanceId}</span>
        </p>
      </div>
    );
  }

  const stepLabel =
    requiresTwoPerson && baseline + extra === 0
      ? "Record first approval (maker)"
      : requiresTwoPerson && baseline + extra === 1
        ? "Record second approval (checker)"
        : "Record approval";

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="text-sm font-semibold text-gray-900">Approvals</h2>
      <p className="mt-1 text-xs text-gray-500">
        Mock UI only — each click simulates one signature in the dual-control log. Production
        should bind to SSO identity + immutable audit append.
      </p>

      <div className="mt-4 flex items-center gap-3">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-300"
            style={{ width: `${(completed / required) * 100}%` }}
          />
        </div>
        <span className="text-sm font-medium tabular-nums text-gray-900">
          {completed}/{required}
        </span>
      </div>

      <ul className="mt-4 space-y-2 text-sm text-gray-600">
        {requiresTwoPerson ? (
          <>
            <li className="flex items-center gap-2">
              <span
                className={
                  completed >= 1 ? "text-green-600" : "text-gray-400"
                }
                aria-hidden
              >
                {completed >= 1 ? "✓" : "○"}
              </span>
              First approver (maker)
            </li>
            <li className="flex items-center gap-2">
              <span
                className={
                  completed >= 2 ? "text-green-600" : "text-gray-400"
                }
                aria-hidden
              >
                {completed >= 2 ? "✓" : "○"}
              </span>
              Second approver (checker)
            </li>
          </>
        ) : (
          <li className="flex items-center gap-2">
            <span className={completed >= 1 ? "text-green-600" : "text-gray-400"} aria-hidden>
              {completed >= 1 ? "✓" : "○"}
            </span>
            Single approver (policy class)
          </li>
        )}
      </ul>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={recordApproval}
          disabled={!canRecordMore}
          className="rounded-md bg-indigo-700 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {stepLabel}
        </button>
      </div>

      {showSessionSuccess ? (
        <p className="mt-4 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-900">
          Requirement met for this mock session — wire to{" "}
          <span className="font-mono">governance.approval.record</span> and promote ticket state.
        </p>
      ) : null}
    </div>
  );
}
