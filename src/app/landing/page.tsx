// The landing page reads its samples from the same seed, through the same contract, as the prototype.
import Landing from "@/landing/Landing";
import { seedAdapter, seed } from "@/contract/seedAdapter";

export default async function Page() {
  const a = await seedAdapter.assessment("day1");
  const finding = a ? a.finding : seed.assessment.finding;
  const held = seed.assessment.dimensions.flatMap((d) => ("held_back" in d && d.held_back) ? d.held_back : [])[0];
  return <Landing finding={finding} briefing={seed.briefings[0]} runs={seed.runs} handoffs={seed.handoffs} heldBack={{ label: held.label, reason: held.reason }} />;
}
