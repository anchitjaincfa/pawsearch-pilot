export type DemoCase = { name: string; kind: string; emoji: string; area: string; reported: string; trait: string; tone: string; status: string };

export const demoCases: DemoCase[] = [
  { name: "Luna", kind: "4-year-old orange tabby", emoji: "🐈", area: "Dolores Park area, San Francisco", reported: "3 hours ago", trait: "Shy · may hide", tone: "cat", status: "Human review" },
  { name: "Milo", kind: "Black Labrador mix", emoji: "🐕", area: "North Berkeley neighborhood", reported: "Today", trait: "Friendly · food motivated", tone: "dog", status: "Search area logged" },
  { name: "Pepper", kind: "Gray-and-white rabbit", emoji: "🐇", area: "Rockridge, Oakland", reported: "Yesterday", trait: "Nervous · do not chase", tone: "rabbit", status: "Pilot notified" }
];

export const ownerStates = [
  ["Request received", "Your report is in the human-review queue.", "done"],
  ["Phone verification complete", "A simulated consent record is attached.", "done"],
  ["Coverage review", "A dispatcher is checking pilot-program coverage.", "wait"],
  ["Search update", "No live search is running in this pilot demo.", "muted"]
] as const;
