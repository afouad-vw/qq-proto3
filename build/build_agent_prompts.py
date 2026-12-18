#!/usr/bin/env python3
"""QuidQuo agent generator, Round 2.

Reads the framework set (frameworks/*.md) and writes the runtime prompts the
agents run on, plus the machine-readable files the build and the evaluation
harness use.

    python3 build/build_agent_prompts.py            # generate
    python3 build/build_agent_prompts.py --check    # generate, fail on any error

Runtime prompt = agent prompt + framework prompt + scoped state
(FOUNDATION_04, Personas). This script writes the first two; the scoped state
comes from the record at run time.

What it reads from FOUNDATION_04 (FC8): the Agents table, the Human Gates
sheet, the escalation thresholds, both named-handoff tables and Aether's
rhythm. Every generated agent prompt carries its own gates, all thresholds,
its handoffs and the rhythm, so the AGENT_*.md files no longer need them by
hand.

What it does with the frameworks (FC1): the Method, Decision Rules and Output
Contract govern. In the generated prompt they come first; every other sheet
follows under a heading that says it is reference and gives way to them.

What it checks (FC13): every framework has a Method, Step Map, Decision Rules
and Output Contract; every step map matches its Method step for step; every
step is marked code, single call, agent or person; a step whose rule is a
HUMAN GATE runs as person; every gate owner and handoff end is a known agent.
The results go to build/generator_report.md.

Standard library only.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "frameworks"
OUT = ROOT / "build"
GENERATOR_VERSION = "2.0.0"

RUNS_AS = {"code", "single call", "agent", "person"}
GOVERNING = ["Overview", "Method", "Step Map", "Decision Rules", "Output Contract",
             "Quality & Anti-Patterns", "Requirement Document"]

# Agents named in FOUNDATION_04, with the short names other sheets use.
AGENT_ALIASES = {
    "Aether": ["aether"],
    "Identity Agent": ["identity"],
    "Assessment Agent": ["assessment"],
    "Staffing Agent": ["staffing"],
    "Build Agent": ["build"],
    "Deal Flow Agent": ["deal flow"],
    "Deal Terms Agent": ["deal terms"],
    "Investor Relations Agent": ["investor relations"],
    "Presence Agent": ["presence"],
    "Market Agent": ["market"],
    "Control Plane": ["control plane", "support", "support (control plane)"],
}


# ---------------------------------------------------------------- parsing

def read(p: Path) -> str:
    return p.read_text(encoding="utf-8")


def sha(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def sections(text: str) -> dict[str, str]:
    """Split on '## ' headings; returns {heading: body} in file order."""
    out: dict[str, str] = {}
    cur, buf = "_preamble", []
    for line in text.splitlines():
        if line.startswith("## "):
            out[cur] = "\n".join(buf).strip()
            cur, buf = line[3:].strip(), []
        else:
            buf.append(line)
    out[cur] = "\n".join(buf).strip()
    return out


def table_after(body: str, header_starts: str) -> list[dict[str, str]]:
    """Rows of the pipe table whose header line starts with header_starts."""
    lines = body.splitlines()
    for i, line in enumerate(lines):
        if line.strip().startswith(header_starts) and " | " in line:
            cols = [c.strip() for c in line.split(" | ")]
            rows = []
            for row in lines[i + 1:]:
                if " | " not in row:
                    break
                cells = [c.strip() for c in row.split(" | ")]
                if len(cells) < len(cols):
                    cells += [""] * (len(cols) - len(cells))
                rows.append(dict(zip(cols, cells[:len(cols) - 1] + [" | ".join(cells[len(cols) - 1:])])))
            return rows
    return []


def method_rows(body: str) -> list[dict[str, str]]:
    """All numbered rows of every 'Step|#  | Action | Output ...' table in the Method section.

    Some methods run in phases, each its own table (F_02); a two-column ordering
    table (F_06A's 'Order and final step') is not a method table and is skipped.
    """
    rows: list[dict[str, str]] = []
    lines = body.splitlines()
    for i, line in enumerate(lines):
        cols = [c.strip() for c in line.split(" | ")]
        if len(cols) >= 3 and cols[0] in ("Step", "#") and cols[1] == "Action" and cols[2] == "Output":
            for row in lines[i + 1:]:
                if " | " not in row:
                    break
                cells = [c.strip() for c in row.split(" | ")]
                if re.fullmatch(r"\d+[a-z]?", cells[0]):
                    d = dict(zip(cols, cells + [""] * (len(cols) - len(cells))))
                    d["Step"] = cells[0]
                    rows.append(d)
    return rows


def strip_header(text: str) -> str:
    """Drop the title line, Round 2 notes and the stale 'GENERATED ... do not edit' line."""
    keep = []
    for line in text.splitlines():
        if line.startswith("# ") and not keep:
            continue
        if line.startswith("> "):
            continue
        if "GENERATED from" in line and "do not edit" in line:
            continue
        keep.append(line)
    return "\n".join(keep).strip()


def canon_agent(name: str) -> str | None:
    n = name.lower().strip()
    n = re.split(r"[:(;·]", n)[0].strip()
    n = re.sub(r"^the ", "", n)
    n = re.sub(r"\s*[›>].*$", "", n)          # "Build › Brand" -> "build"
    n = n.replace(" agent", "").strip()
    for canon, aliases in AGENT_ALIASES.items():
        if n == canon.lower().replace(" agent", "") or n in aliases:
            return canon
    return None


# ---------------------------------------------------------------- FOUNDATION_04

def read_foundation(errors: list[str]) -> dict:
    text = read(SRC / "FOUNDATION_04_Agent_Contracts.md")
    s = sections(text)
    agents = table_after(s.get("Agents", ""), "Agent | Serves")
    gates = table_after(s.get("Human Gates", ""), "Gate | Why")
    thresholds = table_after(s.get("Human Gates", ""), "Trigger | Rule")
    founder_handoffs = table_after(s.get("Aether Orchestration", ""), "# | From → to")
    extra_handoffs = table_after(s.get("Handoffs and Rhythm", ""), "From | To")

    handoffs = []
    for h in founder_handoffs:
        frm, _, to = h["From → to"].partition("→")
        handoffs.append({"from": frm.strip(), "to": to.strip(), "when": h["When"],
                         "travels": h["What travels"], "source": "Aether Orchestration"})
    for h in extra_handoffs:
        handoffs.append({"from": h["From"], "to": h["To"], "when": h["When"],
                         "travels": h["What travels"], "source": "Handoffs and Rhythm"})

    rhythm_body = s.get("Handoffs and Rhythm", "")
    m = re.search(r"AETHER'S RHYTHM\n(.+)", rhythm_body, re.S)
    rhythm = m.group(1).strip() if m else ""
    if not rhythm:
        errors.append("FOUNDATION_04: Aether's rhythm not found in Handoffs and Rhythm")

    for g in gates:
        owner = g["Owner"]
        if owner not in ("Every agent", "The senior using it") and not canon_agent(owner):
            errors.append(f"FOUNDATION_04 gate '{g['Gate']}': unknown owner '{owner}'")
    for h in handoffs:
        for end in (h["from"], h["to"]):
            if end.lower() in ("any senior", "the owning senior"):
                continue
            if not canon_agent(end.split("(")[0]):
                errors.append(f"FOUNDATION_04 handoff {h['from']} -> {h['to']}: unknown agent '{end}'")

    return {"agents": agents, "gates": gates, "thresholds": thresholds,
            "handoffs": handoffs, "rhythm": rhythm, "sha256": sha(text)}


# ---------------------------------------------------------------- frameworks

def parse_framework(path: Path, errors: list[str], warnings: list[str]) -> dict:
    text = read(path)
    s = sections(text)
    fid = path.stem
    # The output contract sits in its own sheet, or inside a combined sheet (F_06D's "Output & Quality").
    contract_sheet = "Output Contract" if "Output Contract" in s else next(
        (h for h, b in s.items() if re.search(r"^OUTPUT CONTRACT", b, re.M)), None)
    missing = [h for h in ("Method", "Step Map", "Decision Rules") if h not in s]
    if contract_sheet is None:
        missing.append("Output Contract")
    for h in missing:
        errors.append(f"{fid}: no '{h}' section")

    overview = table_after(s.get("Overview", ""), "Attribute | Value")
    attrs = {r["Attribute"]: r["Value"] for r in overview}
    method = method_rows(s.get("Method", ""))
    steps = table_after(s.get("Step Map", ""), "Step | Action | Runs as")

    # step map against method
    mids = [r["Step"] for r in method]
    sids = [r["Step"] for r in steps]
    if method and steps and mids != sids:
        errors.append(f"{fid}: step map steps {sids} differ from method steps {mids}")
    mby = {r["Step"]: r for r in method}
    stepmap = []
    for r in steps:
        runs = r["Runs as"].strip().lower()
        if runs not in RUNS_AS:
            errors.append(f"{fid} step {r['Step']}: runs as '{r['Runs as']}', not one of {sorted(RUNS_AS)}")
        mrow = mby.get(r["Step"], {})
        prefix = r["Action"][:60].rstrip(" .")
        if mrow and not mrow.get("Action", "").startswith(prefix[:40]):
            errors.append(f"{fid} step {r['Step']}: step map action differs from method")
        rule = mrow.get("Rule", "")
        gate = "HUMAN GATE" in rule.upper()
        if gate and runs != "person":
            warnings.append(f"{fid} step {r['Step']}: rule is a HUMAN GATE but runs as '{runs}' "
                            f"(the gate is a confirmation inside an agent step; CTO to confirm)")
        stepmap.append({"step": r["Step"], "action": mrow.get("Action", r["Action"]),
                        "runs_as": runs, "human_gate": gate})

    governing = GOVERNING + ([contract_sheet] if contract_sheet and contract_sheet not in GOVERNING else [])
    legacy = [h for h in s if h not in governing and h != "_preamble"]
    fc1 = "One model (FC1)" in text or "Method, Decision Rules and Output Contract govern" in text

    owner = attrs.get("Owner") or attrs.get("Owner / mode") or ""
    if not owner:   # no identity table: the line under the title names the owner ("Assessment › Venture score · ...")
        lines = [l for l in s.get("Overview", "").splitlines() if l.strip()]
        owner = lines[1].split("·")[0].strip() if len(lines) > 1 else ""
    return {"id": fid, "framework_id": attrs.get("framework_id", fid), "owner": owner,
            "release": attrs.get("Release", "1"), "sections": s, "stepmap": stepmap,
            "legacy_sheets": legacy, "governing": governing, "fc1": fc1, "sha256": sha(text)}


def framework_prompt(fw: dict) -> str:
    s = fw["sections"]
    out = [f"# Framework {fw['framework_id']}",
           "",
           f"Owner: {fw['owner'] or 'see Overview'}. Generated by build_agent_prompts.py "
           f"v{GENERATOR_VERSION} from frameworks/{fw['id']}.md (sha256 {fw['sha256'][:12]}). "
           "Edit the source file, never this one.",
           ""]
    for h in fw["governing"]:
        if h in s and s[h]:
            out += [f"## {h}", "", s[h], ""]
    if fw["legacy_sheets"]:
        out += ["## Reference sheets",
                "",
                "The sheets below are reference. Where any of them differs from the Method, "
                "Decision Rules or Output Contract above, those govern, in one namespace (FC1).",
                ""]
        for h in fw["legacy_sheets"]:
            if s[h]:
                out += [f"### {h}", "", s[h], ""]
    return "\n".join(out).rstrip() + "\n"


# ---------------------------------------------------------------- agents

def agent_prompt(path: Path, f4: dict, frameworks: list[dict], errors: list[str]) -> tuple[str, dict]:
    text = read(path)
    s = sections(text)
    raw = path.stem.replace("AGENT_", "").replace("_", " ")
    name = canon_agent(raw) or raw
    for h in ("Requirement Document", "Persona", "Scope", "Discipline"):
        if h not in s:
            errors.append(f"{path.stem}: no '{h}' section")

    row = next((a for a in f4["agents"] if canon_agent(a["Agent"]) == name), None)
    if row is None:
        errors.append(f"{path.stem}: not in the FOUNDATION_04 Agents table")

    gates = [g for g in f4["gates"]
             if canon_agent(g["Owner"]) == name or g["Owner"] in ("Every agent", "The senior using it")]
    handoffs = [h for h in f4["handoffs"]
                if canon_agent(h["from"].split("(")[0]) == name or canon_agent(h["to"].split("(")[0]) == name
                or h["from"].lower() == "any senior" and name not in ("Aether",)
                or (h["to"].lower() == "the owning senior" and name != "Market Agent")]
    owned = [fw["id"] for fw in frameworks if canon_agent(fw["owner"]) == name]

    out = [f"# {name}", "",
           f"Generated by build_agent_prompts.py v{GENERATOR_VERSION} from frameworks/{path.stem}.md "
           f"and FOUNDATION_04 (sha256 {f4['sha256'][:12]}). Edit the sources, never this file.", ""]
    if row:
        out += ["## Identity", "",
                f"- Serves: {row['Serves']}",
                f"- Release: {row['Release']}",
                f"- Tier, exposure and autonomy (recorded separately): {row['Tier · exposure · autonomy']}",
                f"- Mandate: {row['Mandate']}",
                f"- Owns (exclusive write): {row['Owns (exclusive write)']}",
                f"- Never writes: {row['Never writes']}", ""]
    for h in ("Persona", "Scope", "Discipline", "Requirement Document"):
        if h in s:
            out += [f"## {h}", "", strip_header(s[h]), ""]

    out += ["## Human gates you hold", "",
            "Halt and ask for explicit approval with a confirmation card: the action, the specific values, "
            "the consequence and one affirmative.", ""]
    for g in gates:
        out.append(f"- {g['Gate']}: {g['Why']}")
    out += ["", "## Escalation thresholds (every agent, both doors)", ""]
    for t in f4["thresholds"]:
        out.append(f"- {t['Trigger']}: {t['Rule']}")
    out += ["", "A threshold reached mid-run pauses the run at that step. No rhythm setting reaches a threshold.", ""]

    out += ["## Your named handoffs", ""]
    if handoffs:
        for h in handoffs:
            out.append(f"- {h['from']} → {h['to']}, when {h['when'][0].lower() + h['when'][1:]}: {h['travels']}")
    else:
        out.append("- None named. Completion summaries and immediate notices go to Aether (PL_06).")
    out += ["", "## Rhythm", ""]
    if name == "Aether":
        out.append(f2_rhythm(f4))
    else:
        out.append("Your work reaches the member through Aether's morning briefing and, when an event touches "
                   "the case, a real-time message, on the rhythm settings of each membership. You never "
                   "message a member on a schedule of your own.")
    if owned:
        out += ["", "## Frameworks you run", ""] + [f"- {fid}" for fid in sorted(owned)]
    meta = {"agent": name, "source": path.name, "sha256": sha(text), "gates": [g["Gate"] for g in gates],
            "handoffs": len(handoffs), "frameworks": sorted(owned)}
    return "\n".join(out).rstrip() + "\n", meta


def f2_rhythm(f4: dict) -> str:
    return f4["rhythm"]


# ---------------------------------------------------------------- main

def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true", help="exit non-zero on any error")
    args = ap.parse_args()

    errors: list[str] = []
    warnings: list[str] = []
    f4 = read_foundation(errors)

    fw_paths = sorted(list(SRC.glob("F_*.md")) + list(SRC.glob("PL_*.md")))
    frameworks = [parse_framework(p, errors, warnings) for p in fw_paths]

    (OUT / "prompts" / "agents").mkdir(parents=True, exist_ok=True)
    (OUT / "prompts" / "frameworks").mkdir(parents=True, exist_ok=True)

    for fw in frameworks:
        (OUT / "prompts" / "frameworks" / f"{fw['id']}.md").write_text(framework_prompt(fw), encoding="utf-8")

    agents_meta = []
    for p in sorted(SRC.glob("AGENT_*.md")):
        prompt, meta = agent_prompt(p, f4, frameworks, errors)
        (OUT / "prompts" / "agents" / f"{p.stem.replace('AGENT_', '')}.md").write_text(prompt, encoding="utf-8")
        agents_meta.append(meta)

    stepmaps = {fw["id"]: fw["stepmap"] for fw in frameworks}
    counts: dict[str, int] = {}
    for sm in stepmaps.values():
        for st in sm:
            counts[st["runs_as"]] = counts.get(st["runs_as"], 0) + 1

    manifest = {
        "generator_version": GENERATOR_VERSION,
        "source_set": "QuidQuo Frameworks Round 2 (16 December 2026)",
        "foundation_04_sha256": f4["sha256"],
        "agents": agents_meta,
        "frameworks": [{"id": fw["id"], "framework_id": fw["framework_id"], "owner": fw["owner"],
                        "release": fw["release"], "steps": len(fw["stepmap"]), "fc1": fw["fc1"],
                        "reference_sheets": fw["legacy_sheets"], "sha256": fw["sha256"]} for fw in frameworks],
        "step_counts": counts,
        "errors": len(errors),
        "warnings": len(warnings),
    }
    (OUT / "manifest.json").write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    (OUT / "stepmaps.json").write_text(json.dumps(stepmaps, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    (OUT / "handoffs.json").write_text(json.dumps({"handoffs": f4["handoffs"], "rhythm": f4["rhythm"]},
                                                  indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    (OUT / "gates.json").write_text(json.dumps({"gates": f4["gates"], "thresholds": f4["thresholds"]},
                                               indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    rep = ["# Generator report", "",
           f"Generator v{GENERATOR_VERSION}. {len(agents_meta)} agent prompts, {len(frameworks)} framework prompts.",
           f"Step map: {sum(counts.values())} steps — " + ", ".join(f"{k} {v}" for k, v in sorted(counts.items())) + ".",
           f"Frameworks under the one-model rule (FC1): {sum(fw['fc1'] for fw in frameworks)}; "
           "their reference sheets follow the governing sections in each prompt.", "",
           f"## Errors ({len(errors)})", ""] + [f"- {e}" for e in errors] + [
           "", f"## For the CTO to confirm ({len(warnings)})", ""] + [f"- {w}" for w in warnings]
    (OUT / "generator_report.md").write_text("\n".join(rep) + "\n", encoding="utf-8")

    print(f"agents {len(agents_meta)} · frameworks {len(frameworks)} · steps {sum(counts.values())} "
          f"· errors {len(errors)} · to confirm {len(warnings)}")
    for e in errors:
        print("ERROR", e)
    return 1 if (args.check and errors) else 0


if __name__ == "__main__":
    sys.exit(main())
