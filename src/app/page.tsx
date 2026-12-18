// The prototype: every screen draws on the seed through the typed contract, replayed to the chosen chapter.
import screens from "../../build/screens.json";
import { seedAdapter } from "../contract/seedAdapter";
import type { ChapterId } from "../contract/contract";
import Shell from "./Shell";

export default async function Page({ searchParams }: { searchParams: Promise<{ chapter?: string; screen?: string }> }) {
  const { chapter, screen } = await searchParams;
  const chapters = await seedAdapter.chapters();
  const c = chapters.find((x) => x.id === chapter) ?? chapters[0];
  const s = screen && (c.screens.includes(screen) || screen === "S17") ? screen : c.screens[0];
  const snap = await seedAdapter.snapshot(c.id as ChapterId);
  return <Shell snap={snap} screens={screens.screens} screen={s} />;
}
