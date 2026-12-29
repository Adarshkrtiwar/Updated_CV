/** Set to true to publish the "One run, start to finish" section. */
export const publishRun: boolean = false;

/**
 * A guest run on https://fixcars.ai, 29 December 2026 (UTC).
 * Values are copied from the metadata the API returned with the turn.
 */
export const run = {
  date: "29 December 2026",
  input:
    "2015 Honda Civic 1.8L, 98,000 miles. Shakes at idle, worse with the AC on. Check engine light is on and a code reader shows P0301.",
  stages: ["understanding", "matching_cases", "writing", "finalizing"],
  causes: [
    { cause: "Worn spark plug", system: "Ignition system", confidence: "0.9" },
    { cause: "Ignition coil failure", system: "Ignition system", confidence: "0.8" },
    { cause: "Possible valve clearance out of specification", system: "Valve train", confidence: "0.7" },
  ],
  record: [
    ["diagnosisMode", "heuristic"],
    ["documentsQueried", "0"],
    ["evidenceConfidence", "0.2"],
    ["safeToDrive", "false"],
    ["estimatedCost", "$150–900, likely $563"],
    ["cost source", "ai_estimate"],
  ],
};

/**
 * "What broke and what I changed". The section renders once this has entries.
 * Only add failures that really came up in evaluation: an interviewer will ask.
 */
export const failures: { broke: string; cause: string; change: string }[] = [];

export const outcomes = [
  ["status", "live on web, iOS and Android"],
  ["entry points", "text, photo, voice"],
  ["tools", "6"],
  ["evaluation", "real diagnosis cases, failures reviewed by type"],
  ["my part", "architecture, build, deployment, operation"],
];
