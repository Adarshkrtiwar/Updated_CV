import { useId } from "react";

type BoxProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  strong?: boolean;
  small?: boolean;
};

function Box({ x, y, w, h, title, sub, strong, small }: BoxProps) {
  const cy = y + h / 2;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill="var(--paper)"
        stroke={strong ? "var(--accent)" : "var(--ink)"}
        strokeWidth={strong ? 2 : 1}
      />
      <text
        x={x + 14}
        y={sub ? cy - 4 : cy + 5}
        fill="var(--ink)"
        fontSize={small ? 13 : 15}
        fontWeight={small ? 400 : 500}
        className="font-sans"
      >
        {title}
      </text>
      {sub && (
        <text x={x + 14} y={cy + 15} fill="var(--muted)" fontSize={12} className="font-mono">
          {sub}
        </text>
      )}
    </g>
  );
}

function Label({ x, y, children, anchor }: { x: number; y: number; children: string; anchor?: "middle" | "end" }) {
  return (
    <text x={x} y={y} fill="var(--muted)" fontSize={12} textAnchor={anchor} className="font-mono">
      {children}
    </text>
  );
}

const TOOLS = [
  "OBD-II parser",
  "Symptom classifier",
  "NHTSA lookup",
  "Solution generator",
  "Parts pricer",
  "Mechanic finder",
];

const DESC =
  "Symptom text, a dashboard photo read by vision, or voice enters a NestJS orchestrator, which starts a LangGraph agent running GPT-4o. The agent calls six tools: OBD-II parser, symptom classifier, NHTSA lookup, solution generator, parts pricer and mechanic finder. It also queries a retriever, which searches repair guidance and returns passages. The agent then returns ranked causes, repair steps and a cost estimate.";

export function Diagram() {
  const id = useId();
  const arrow = `url(#${id}-a)`;
  const line = { stroke: "var(--ink)", strokeWidth: 1, fill: "none", markerEnd: arrow };
  const dash = { ...line, stroke: "var(--muted)", strokeDasharray: "4 3", markerEnd: `url(#${id}-m)` };

  const defs = (k: string) => (
    <defs>
      {[
        [`${id}-a${k}`, "var(--ink)"],
        [`${id}-m${k}`, "var(--muted)"],
      ].map(([mid, fill]) => (
        <marker key={mid} id={mid} viewBox="0 0 8 8" refX="8" refY="4" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M0 0.5 8 4 0 7.5z" fill={fill} />
        </marker>
      ))}
    </defs>
  );
  const mLine = { ...line, markerEnd: `url(#${id}-as)` };
  const mDash = { ...dash, markerEnd: `url(#${id}-ms)` };

  return (
    <>
      <svg viewBox="0 0 760 588" role="img" aria-label="FixCars.ai architecture" aria-describedby={`${id}-d`} className="hidden h-auto w-full sm:block">
        {defs("")}
        <Box x={1} y={1} w={240} h={56} title="Symptom" sub="text, OBD-II codes" />
        <Box x={260} y={1} w={240} h={56} title="Dashboard photo" sub="vision" />
        <Box x={519} y={1} w={240} h={56} title="Spoken symptom" sub="voice" />
        <path d="M121 57V93" {...line} />
        <path d="M380 57V93" {...line} />
        <path d="M639 57V93" {...line} />

        <Box x={1} y={94} w={758} h={52} title="NestJS orchestrator" />
        <Label x={745} y={125} anchor="end">sessions, API, response stream</Label>
        <path d="M221 146V183" {...line} />

        <Box x={1} y={184} w={440} h={92} title="LangGraph agent" sub="GPT-4o picks the next tool, reads the result" strong />

        <path d="M442 204H543" {...dash} />
        <Label x={492} y={198} anchor="middle">query</Label>
        <path d="M544 232H443" {...dash} />
        <Label x={492} y={226} anchor="middle">passages</Label>
        <Box x={544} y={184} w={215} h={68} title="Retriever" sub="RAG, vector search" />
        <path d="M651 252V315" {...dash} />
        <Box x={544} y={316} w={215} h={68} title="Repair guidance" sub="cited in the answer" />

        <path d="M150 276V315" {...line} />
        <Label x={142} y={300} anchor="end">call</Label>
        <path d="M292 316V277" {...line} />
        <Label x={300} y={300}>result</Label>

        <rect x={1} y={316} width={440} height={184} fill="none" stroke="var(--muted)" />
        <Label x={15} y={338}>six function-calling tools</Label>
        {TOOLS.map((t, i) => (
          <Box key={t} x={15 + (i % 2) * 210} y={350 + Math.floor(i / 2) * 46} w={202} h={38} title={t} small />
        ))}

        <path d="M441 260H492V531" {...line} />
        <Box x={1} y={532} w={758} h={54} title="Answer" />
        <Label x={745} y={564} anchor="end">ranked causes, repair steps, cost estimate</Label>
      </svg>

      <svg viewBox="0 0 342 742" role="img" aria-label="FixCars.ai architecture" aria-describedby={`${id}-d`} className="h-auto w-full sm:hidden">
        {defs("s")}
        <Box x={1} y={1} w={106} h={54} title="Symptom" sub="text" />
        <Box x={118} y={1} w={106} h={54} title="Photo" sub="vision" />
        <Box x={235} y={1} w={106} h={54} title="Voice" sub="speech" />
        <path d="M54 55V85" {...mLine} />
        <path d="M171 55V85" {...mLine} />
        <path d="M288 55V85" {...mLine} />
        <Box x={1} y={86} w={340} h={46} title="NestJS orchestrator" />
        <path d="M171 132V163" {...mLine} />
        <Box x={1} y={164} w={340} h={66} title="LangGraph agent" sub="GPT-4o picks the next tool" strong />

        <path d="M30 230V271" {...mDash} />
        <Label x={38} y={255}>query</Label>
        <path d="M106 272V231" {...mDash} />
        <Label x={114} y={255}>passages</Label>
        <Box x={1} y={272} w={122} h={60} title="Retriever" sub="RAG" />
        <path d="M123 302H145" {...mDash} />
        <Box x={146} y={272} w={136} h={60} title="Repair guidance" sub="cited" />

        <path d="M299 231V373" {...mLine} markerStart={mLine.markerEnd} />
        <Label x={291} y={358} anchor="end">call, result</Label>
        <rect x={1} y={374} width={313} height={286} fill="none" stroke="var(--muted)" />
        <Label x={13} y={396}>six function-calling tools</Label>
        {TOOLS.map((t, i) => (
          <Box key={t} x={13} y={408 + i * 41} w={289} h={34} title={t} small />
        ))}
        <path d="M329 230V687" {...mLine} />
        <Box x={1} y={688} w={340} h={52} title="Answer" sub="causes, steps, cost" />
      </svg>
      <p id={`${id}-d`} className="sr-only">{DESC}</p>
    </>
  );
}
