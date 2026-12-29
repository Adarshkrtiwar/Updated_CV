/**
 * Everything in [SQUARE BRACKETS] is waiting for a real value.
 * Fill these from logs and evaluation notes. An interviewer will ask about each one.
 *
 * The live site hides whatever still has a placeholder in it. Local and preview builds show it.
 * The trace appears once every row is filled; failures and measured rows appear one by one.
 */
const live = process.env.VERCEL_ENV === "production";
export const ready = (item: unknown) => !live || !/\[[A-Z]/.test(JSON.stringify(item));

/** One real case. Add or remove steps to match the tools that actually fired. */
export const trace: { step: string; value: string[]; note: string }[] = [
  { step: "input", value: ["[WHAT THE DRIVER TYPED OR SAID]"], note: "[TEXT, PHOTO OR VOICE, AND THE VEHICLE]" },
  { step: "step 1", value: ["[TOOL NAME]", "[WHAT IT RETURNED]"], note: "[WHY THE AGENT CALLED IT]" },
  { step: "step 2", value: ["[TOOL NAME]", "[WHAT IT RETURNED]"], note: "[WHY THE AGENT CALLED IT]" },
  { step: "step 3", value: ["[TOOL NAME]", "[WHAT IT RETURNED]"], note: "[WHY THE AGENT CALLED IT]" },
  { step: "retrieval", value: ["[PASSAGES RETURNED]", "[SOURCE]"], note: "[WHAT THE AGENT USED FROM THEM]" },
  { step: "output", value: ["[RANKED CAUSES]", "[COST ESTIMATE]"], note: "[REPAIR STEPS]" },
];

/** Three or four failures found during evaluation. */
export const failures: { failure: string; why: string; fix: string }[] = [
  { failure: "[WHAT WENT WRONG, NAMING THE TOOL OR STEP]", why: "[ACTUAL CAUSE]", fix: "[PROMPT, TOOL-SCHEMA OR GUARDRAIL CHANGE]" },
  { failure: "[WHAT WENT WRONG, NAMING THE TOOL OR STEP]", why: "[ACTUAL CAUSE]", fix: "[PROMPT, TOOL-SCHEMA OR GUARDRAIL CHANGE]" },
  { failure: "[WHAT WENT WRONG, NAMING THE TOOL OR STEP]", why: "[ACTUAL CAUSE]", fix: "[PROMPT, TOOL-SCHEMA OR GUARDRAIL CHANGE]" },
];

export const measured = [
  ["[X]%", "top-ranked cause correct on evaluated cases"],
  ["[X]", "cases in the evaluation set"],
  ["[X]s", "median time to full answer"],
  ["[X]", "entry points in production use (text / photo / voice)"],
];

export const context = [
  ["status", "live on web, iOS and Android"],
  ["my role", "architecture, build, deployment, operation"],
];
