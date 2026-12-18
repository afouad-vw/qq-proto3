"use client";
// S17. The Control Plane console, internal only (X8, X25).
import { useState } from "react";
import type { Snapshot } from "@/contract/contract";
import evals from "../../seed/evals.json";
import stepmaps from "../../build/stepmaps.json";
import manifest from "../../build/manifest.json";
import { Action, Agent, Panel, Signal, Tabs } from "@/components/ui";
import { useHas, useRecord } from "@/lib/store";
import { agentName } from "./names";

export function S17({ snap }: { snap: Snapshot }) {
  const cp = snap.record.control_plane;
  const reviewed = useHas("pause.reviewed");
  const { push } = useRecord();
  const [agent, setAgent] = useState("all");
  const cases = evals.cases.filter((c) => agent === "all" || c.agent === agent);
  return (
    <div className="space-y-4">
      <p className="text-sm"><Signal s="hold">Internal: never seen by users</Signal></p>
      <Tabs tabs={[
        ["Agents", (
          <Panel key="a" title="Control Plane, Release 1">
            <table className="w-full text-sm"><thead><tr className="text-left opacity-70"><th className="py-1">Agent</th><th>Owner</th><th>May</th></tr></thead><tbody>
              {cp.agents.map((a) => <tr key={a.id} className="border-t border-border"><td className="py-1.5"><Agent name={agentName(snap, a.id)} /></td><td>{a.owner}</td><td>Pause, never move a user&apos;s work</td></tr>)}
            </tbody></table>
            <div className="mt-4 rounded-md border border-hold/60 p-3 text-sm">
              <p><Agent name="Trust and safety" /> paused a run in {cp.pause.venture} (<span className="font-mono">{cp.pause.run}</span>): {cp.pause.reason}.</p>
              <p className="mt-1 text-xs opacity-70">Reviewed by {cp.pause.reviewer}; any appeal goes to {cp.pause.appeal_to}, who did not make the call.</p>
              <div className="mt-2">{reviewed ? <Signal s="up">Reviewed: draft returned to that venture's Presence to remove the claim</Signal> : <Action onClick={() => push({ type: "pause.reviewed", label: "Pause reviewed" })}>Review the pause</Action>}</div>
            </div>
          </Panel>)],
        ["Step maps", (
          <Panel key="s" title={`Step maps: ${Object.keys(stepmaps).length} frameworks`}>
            <p className="text-sm">Each step runs as code, a single call, an agent or a person. Code where rules are enough; agents keep the judgement; every path touching money runs as code or a person.</p>
            <table className="mt-3 w-full text-sm"><thead><tr className="text-left opacity-70"><th className="py-1">Framework</th><th>Code</th><th>Single call</th><th>Agent</th><th>Person</th></tr></thead><tbody>
              {Object.entries(stepmaps).map(([id, steps]) => { const c = (k: string) => (steps as { runs_as: string }[]).filter((x) => x.runs_as === k).length;
                return <tr key={id} className="border-t border-border"><td className="py-1 font-mono text-xs">{id}</td><td className="font-mono">{c("code")}</td><td className="font-mono">{c("single call")}</td><td className="font-mono">{c("agent")}</td><td className="font-mono">{c("person")}</td></tr>; })}
            </tbody></table>
            <p className="mt-2 text-xs opacity-70">First classification, checked against each Method by the generator; the CTO confirms each as its agent is wired.</p>
          </Panel>)],
        ["Requirement documents", (
          <Panel key="q" title="One requirement document per agent">
            <table className="w-full text-sm"><thead><tr className="text-left opacity-70"><th className="py-1">Agent</th><th>Gates held</th><th>Named handoffs</th><th>Frameworks</th><th>Owner</th></tr></thead><tbody>
              {manifest.agents.map((a) => <tr key={a.agent} className="border-t border-border"><td className="py-1.5"><Agent name={a.agent} /></td><td className="font-mono">{a.gates.length}</td><td className="font-mono">{a.handoffs}</td><td className="font-mono">{a.frameworks.length}</td><td>The CTO, until further notice</td></tr>)}
            </tbody></table>
            <p className="mt-2 text-xs opacity-70">Each document names the business problem, current workflow, evaluation scope, guardrails and human review, and success criteria. Owners keep the runbook, the evaluation set and rollback current; one go or no-go evaluation per release.</p>
            <p className="mt-2 text-xs opacity-70">Stage 0: every agent runs in shadow mode on the Sanad seed before invitations; real invitee data only under the Licence Decision Record&apos;s conditions.</p>
          </Panel>)],
        ["Expert review", (
          <Panel key="r" title="Grading outputs">
            <table className="w-full text-sm"><thead><tr className="text-left opacity-70"><th className="py-1">Output</th><th>Grade</th><th>By</th><th>Became a case</th></tr></thead><tbody>
              {cp.reviews.map((r) => <tr key={r.output} className="border-t border-border"><td className="py-1.5">{r.output}</td><td>{r.grade}</td><td>{r.by}</td><td>{r.case_added ? "Yes" : "No"}</td></tr>)}
            </tbody></table>
            <p className="mt-2 text-xs opacity-70">{cp.improvement_permission_note} Design partners grade only their own venture&apos;s outputs.</p>
          </Panel>)],
        ["Evaluation harness", (
          <Panel key="e" title={`Evaluation set: ${evals.cases.length} cases`}>
            <label className="text-sm">Agent <select value={agent} onChange={(e) => setAgent(e.target.value)} className="ml-2 rounded border border-border bg-surface px-2 py-1">
              <option value="all">All</option>{[...new Set(evals.cases.map((c) => c.agent))].map((a) => <option key={a} value={a}>{a.replace("_", " ")}</option>)}</select></label>
            <table className="mt-3 w-full text-sm"><thead><tr className="text-left opacity-70"><th className="py-1">Case</th><th>Kind</th><th>Given</th><th>Checked by</th></tr></thead><tbody>
              {cases.map((c) => <tr key={c.id} className="border-t border-border align-top"><td className="py-1.5 font-mono text-xs">{c.id}</td><td>{c.kind.replace(/_/g, " ")}</td><td>{c.given}</td><td>{c.checked_by === "code" ? "Unit tests (passing)" : "Harness, once agents are wired"}</td></tr>)}
            </tbody></table>
            <p className="mt-2 text-xs opacity-70">Improvement loop: run every case, read traces, cluster failures, fix the most common, rerun; versioned releases with a budget and a stop rule.</p>
          </Panel>)],
      ]} />
    </div>
  );
}
