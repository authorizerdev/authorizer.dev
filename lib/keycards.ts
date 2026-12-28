/**
 * The keycard picture, shared by the hero, page headers and share images.
 * Two punched cards: Maya's holes are what Maya can open, the agent's are what it
 * was given, and a file opens only where both have one.
 * Units: the scene is 100 wide and 112 high; every hole is HOLE square.
 */
export const HOLE = 30;

export const CARD_FILES = [
  { name: "Roadmap", x: 20, y: 36, maya: true, given: true },
  { name: "Q4 plan", x: 54, y: 36, maya: true, given: true },
  { name: "Payroll", x: 20, y: 70, maya: true, given: false },
  { name: "Board notes", x: 54, y: 70, maya: false, given: true },
];

type Point = { x: number; y: number };

/** A rounded card with square holes; fill it with the evenodd rule. */
const card = (x: number, y: number, w: number, h: number, holes: Point[]) =>
  `M${x + 3} ${y}h${w - 6}a3 3 0 0 1 3 3v${h - 6}a3 3 0 0 1 -3 3h${6 - w}a3 3 0 0 1 -3 -3v${6 - h}a3 3 0 0 1 3 -3z` +
  holes.map((f) => `M${f.x} ${f.y}h${HOLE}v${HOLE}h${-HOLE}z`).join("");

export const mayaCard = card(0, 0, 90, 106, CARD_FILES.filter((f) => f.maya));
export const agentCard = (holes: Point[]) => card(10, 16, 90, 96, holes);
