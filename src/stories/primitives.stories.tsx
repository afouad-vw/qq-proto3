// The catalogue of primitives and their states (Prototype Brief v1.2, build order step 2).
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Action, Agent, Confidence, Confirm, Fig, Grade, Held, Line, Panel, Signal, Source, Tabs, TwinStill, Working } from "@/components/ui";

const meta: Meta = { title: "Primitives" };
export default meta;
type S = StoryObj;

export const Actions: S = { render: () => <div className="flex gap-2"><Action>Staff the team</Action><Action kind="quiet">Not now</Action><Action disabled>Disabled</Action></div> };
export const Signals: S = { render: () => <div className="flex flex-col gap-2"><Signal s="up">Confirmed</Signal><Signal s="hold">Waiting for your confirmation</Signal><Signal s="down">Declined</Signal></div> };
export const Figures: S = { render: () => <div className="flex flex-col gap-2"><Fig v={48} word="Score" unit="out of 100" /><Fig v={1592} unit="credits" /><Confidence c={0.38} /></div> };
export const Evidence: S = { render: () => <div className="flex flex-wrap gap-2"><Grade g="primary" /><Grade g="supported" /><Grade g="interview" /><Grade g="estimated" /><Grade g="gap" /><Source s="own_documents" /><Source s="public_source" /><Source s="simulated" /></div> };
export const HeldBack: S = { render: () => <Held label="Customer retention: held back, not enough evidence yet" reason="Neither pilot renewed and there is no subscriber" /> };
export const AgentVoice: S = { render: () => <p>Briefing from <Agent name="Aether" />, with <Agent name="Market" /> and <Agent name="Build" />.</p> };
export const Conversation: S = { render: () => <div className="space-y-2"><Line who="identity">Are you building Sanad alone, or with other people?</Line><Line who="member">With Nour and Salma.</Line></div> };
export const ConfirmationCard: S = { render: () => <Confirm who="A member" id="story" action="Publish Presence's post on handover times" values={[["Where", "Sanad's public page"]]} consequence="It leaves the platform and cannot be recalled." affirm="Publish" /> };
export const WorkingState: S = { render: () => <Working id="story-run" agent="Build" doing="Reading the two distributors' tender rules" /> };
export const PanelAndTabs: S = { render: () => <Panel title="Panel"><Tabs tabs={[["One", <p key="1">First</p>], ["Two", <p key="2">Second</p>]]} /></Panel> };
export const TwinStates: S = { render: () => <div className="flex flex-wrap gap-4">{(["Seed", "Walls drawn", "Scanned", "Staffed", "Living"] as const).map((s) => <figure key={s}><TwinStill state={s} size={140} /><figcaption className="text-center text-xs">{s}</figcaption></figure>)}</div> };
