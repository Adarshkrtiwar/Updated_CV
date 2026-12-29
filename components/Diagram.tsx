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
        x={x + 18}
        y={sub ? cy - 4 : cy + 6}
        fill="var(--ink)"
        fontSize={small ? 16 : 18}
        fontWeight={small ? 400 : 500}
        className="font-sans"
      >
        {title}
      </text>
      {sub && (
        <text x={x + 18} y={cy + 18} fill="var(--muted)" fontSize={14} className="font-mono">
          {sub}
        </text>
      )}
    </g>
  );
}

function Label({ x, y, children, anchor }: { x: number; y: number; children: string; anchor?: "middle" | "end" }) {
  return (
    <text x={x} y={y} fill="var(--muted)" fontSize={14} textAnchor={anchor} className="font-mono">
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

/** Below 960px it scrolls sideways instead of shrinking the type. */
export function Diagram() {
  const id = useId();
  const line = { stroke: "var(--ink)", strokeWidth: 1, fill: "none", markerEnd: `url(#${id}-a)` };
  const dash = { stroke: "var(--muted)", strokeWidth: 1, fill: "none", strokeDasharray: "5 4", markerEnd: `url(#${id}-m)` };

  return (
    <div role="region" aria-label="FixCars.ai architecture diagram" tabIndex={0} className="overflow-x-auto">
      <svg viewBox="0 0 1100 612" role="img" aria-label="FixCars.ai architecture" aria-describedby={`${id}-d`} className="block h-auto w-full min-w-[960px]">
        <defs>
          {[
            ["a", "var(--ink)"],
            ["m", "var(--muted)"],
          ].map(([k, fill]) => (
            <marker key={k} id={`${id}-${k}`} viewBox="0 0 8 8" refX="8" refY="4" markerWidth="9" markerHeight="9" orient="auto">
              <path d="M0 0.5 8 4 0 7.5z" fill={fill} />
            </marker>
          ))}
        </defs>

        <Box x={1} y={1} w={350} h={64} title="Symptom" sub="text, OBD-II codes" />
        <Box x={375} y={1} w={350} h={64} title="Dashboard photo" sub="vision" />
        <Box x={749} y={1} w={350} h={64} title="Spoken symptom" sub="voice" />
        <path d="M176 65V103" {...line} />
        <path d="M550 65V103" {...line} />
        <path d="M924 65V103" {...line} />

        <Box x={1} y={104} w={1098} h={56} title="NestJS orchestrator" />
        <Label x={1081} y={137} anchor="end">sessions, API, response stream</Label>
        <path d="M321 160V199" {...line} />

        <Box x={1} y={200} w={640} h={100} title="LangGraph agent" sub="GPT-4o picks the next tool, reads the result" strong />

        <path d="M642 222H769" {...dash} />
        <Label x={705} y={215} anchor="middle">query</Label>
        <path d="M770 254H643" {...dash} />
        <Label x={705} y={247} anchor="middle">passages</Label>
        <Box x={770} y={200} w={329} h={76} title="Retriever" sub="RAG, vector search" />
        <path d="M934 276V345" {...dash} />
        <Box x={770} y={346} w={329} h={76} title="Repair guidance" sub="cited in the answer" />

        <path d="M220 300V345" {...line} />
        <Label x={211} y={328} anchor="end">call</Label>
        <path d="M422 346V301" {...line} />
        <Label x={431} y={328}>result</Label>

        <rect x={1} y={346} width={640} height={162} fill="none" stroke="var(--muted)" />
        <Label x={19} y={372}>six function-calling tools</Label>
        {TOOLS.map((t, i) => (
          <Box key={t} x={19 + (i % 3) * 205} y={388 + Math.floor(i / 3) * 54} w={194} h={44} title={t} small />
        ))}

        <path d="M641 283H705V551" {...line} />
        <Box x={1} y={552} w={1098} h={58} title="Answer" />
        <Label x={1081} y={586} anchor="end">ranked causes, repair steps, cost estimate</Label>
      </svg>
      <p id={`${id}-d`} className="sr-only">{DESC}</p>
    </div>
  );
}
