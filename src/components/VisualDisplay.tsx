import type { DotPosition, FillName, ShapeName, VisualCell, VisualSpec } from "../types";

const colors: Record<FillName, string> = {
  ink: "#20242a",
  slate: "#53606f",
  teal: "#0f766e",
  gold: "#b7791f",
  coral: "#b84a5a",
  plum: "#6d4c8d",
  white: "#f8fafc",
  red: "#c2413f",
  blue: "#2563eb",
  green: "#15803d",
  yellow: "#f2c94c",
  black: "#111827"
};

type VisualDisplayProps = {
  visual: VisualSpec;
};

export default function VisualDisplay({ visual }: VisualDisplayProps) {
  if (visual.kind === "memory") {
    return (
      <div className="visual-block memory-visual" aria-label={visual.label ?? "Memory prompt"}>
        {visual.label && <div className="visual-label">{visual.label}</div>}
        {visual.rows.map((row) => (
          <div className="memory-row" key={row}>
            {row}
          </div>
        ))}
      </div>
    );
  }

  const columns = visual.kind === "matrix" ? visual.columns : visual.kind === "spatial" ? visual.columns ?? visual.cells.length : visual.cells.length;
  const className = `visual-block ${visual.kind}-visual`;
  const columnClass = `visual-columns-${Math.max(1, Math.min(columns, 9))}`;

  return (
    <div className={className} aria-label={visual.label ?? `${visual.kind} visual`}>
      {visual.label && <div className="visual-label">{visual.label}</div>}
      <div className={`visual-grid ${columnClass}`}>
        {visual.cells.map((cell, index) => (
          <div className="visual-cell" key={`${visual.kind}-${index}`}>
            <VisualCellSvg cell={cell} index={index} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function VisualCellPreview({ cell }: { cell: VisualCell }) {
  return (
    <span className="option-visual" aria-hidden="true">
      <VisualCellSvg cell={cell} index={0} />
    </span>
  );
}

function VisualCellSvg({ cell, index }: { cell: VisualCell; index: number }) {
  if (cell.missing) {
    return (
      <svg viewBox="0 0 100 100" role="img" aria-label="Missing cell">
        <rect x="18" y="18" width="64" height="64" rx="10" fill="none" stroke="currentColor" strokeDasharray="6 7" />
        <text x="50" y="58" textAnchor="middle" className="svg-question-mark">
          ?
        </text>
      </svg>
    );
  }

  if (cell.miniGrid) {
    return <MiniGridSvg cell={cell} />;
  }

  if (cell.parts) {
    return <PartsSvg cell={cell} index={index} />;
  }

  if (cell.text !== undefined) {
    return (
      <svg viewBox="0 0 100 100" role="img" aria-label={cell.text || "Blank visual cell"}>
        <text x="50" y="58" textAnchor="middle" className="svg-text">
          {cell.text}
        </text>
      </svg>
    );
  }

  const count = Math.max(1, Math.min(cell.count ?? 1, 9));
  const points = getPositions(count);
  const shape = cell.shape ?? "circle";
  const fill = colors[cell.fill ?? "teal"];
  const accent = colors[cell.accent ?? cell.fill ?? "teal"];

  return (
    <svg viewBox="0 0 100 100" role="img" aria-label={`${cell.fill ?? "colored"} ${shape}`}>
      {points.map((point, pointIndex) => (
        <Shape
          key={`${index}-${pointIndex}`}
          shape={shape}
          fill={fill}
          stroke={accent}
          x={point.x}
          y={point.y}
          size={point.size}
          rotation={cell.rotation ?? 0}
        />
      ))}
      {cell.dot && <Dot position={cell.dot} />}
    </svg>
  );
}

function PartsSvg({ cell, index }: { cell: VisualCell; index: number }) {
  const parts = cell.parts?.slice(0, 3) ?? [];
  const xPositions: Record<number, number[]> = {
    1: [50],
    2: [34, 66],
    3: [24, 50, 76]
  };
  const positions = xPositions[parts.length] ?? [50];

  return (
    <svg viewBox="0 0 100 100" role="img" aria-label="Combined visual symbols">
      {parts.map((part, partIndex) => {
        if (part.text !== undefined) {
          return (
            <text x={positions[partIndex]} y="58" textAnchor="middle" className="svg-text" key={`${index}-part-${partIndex}`}>
              {part.text}
            </text>
          );
        }

        return (
          <g key={`${index}-part-${partIndex}`}>
            <Shape
              shape={part.shape ?? "circle"}
              fill={colors[part.fill ?? cell.fill ?? "teal"]}
              stroke={colors[part.accent ?? part.fill ?? cell.accent ?? cell.fill ?? "teal"]}
              x={positions[partIndex]}
              y={50}
              size={parts.length > 2 ? 26 : 34}
              rotation={part.rotation ?? 0}
            />
          </g>
        );
      })}
    </svg>
  );
}

function MiniGridSvg({ cell }: { cell: VisualCell }) {
  const columns = cell.miniGridColumns ?? 3;
  const values = cell.miniGrid ?? [];
  const rows = Math.ceil(values.length / columns);
  const blockSize = Math.min(22, 70 / Math.max(columns, rows));
  const gap = 4;
  const width = columns * blockSize + (columns - 1) * gap;
  const height = rows * blockSize + (rows - 1) * gap;
  const startX = (100 - width) / 2;
  const startY = (100 - height) / 2;

  return (
    <svg viewBox="0 0 100 100" role="img" aria-label="Small block diagram">
      {values.map((value, index) => {
        const column = index % columns;
        const row = Math.floor(index / columns);
        const filled = value === "#" || value === "1" || value === "x";
        const highlight = value === "h";

        return (
          <rect
            key={`${row}-${column}`}
            x={startX + column * (blockSize + gap)}
            y={startY + row * (blockSize + gap)}
            width={blockSize}
            height={blockSize}
            rx="4"
            fill={filled ? colors[cell.fill ?? "teal"] : highlight ? colors.coral : "transparent"}
            stroke={filled || highlight ? colors[cell.accent ?? cell.fill ?? "teal"] : "currentColor"}
            strokeOpacity={filled || highlight ? 1 : 0.25}
            strokeWidth="2"
          />
        );
      })}
    </svg>
  );
}

function Shape({
  shape,
  fill,
  stroke,
  x,
  y,
  size,
  rotation
}: {
  shape: ShapeName;
  fill: string;
  stroke: string;
  x: number;
  y: number;
  size: number;
  rotation: number;
}) {
  const half = size / 2;
  const transform = `translate(${x} ${y}) rotate(${rotation})`;

  switch (shape) {
    case "square":
      return <rect x={-half} y={-half} width={size} height={size} rx="7" fill={fill} stroke={stroke} strokeWidth="2" transform={transform} />;
    case "triangle":
      return <polygon points={`0,${-half} ${half},${half} ${-half},${half}`} fill={fill} stroke={stroke} strokeWidth="2" transform={transform} />;
    case "diamond":
      return <polygon points={`0,${-half} ${half},0 0,${half} ${-half},0`} fill={fill} stroke={stroke} strokeWidth="2" transform={transform} />;
    case "hexagon":
      return (
        <polygon
          points={`${-half * 0.75},${-half} ${half * 0.75},${-half} ${half},0 ${half * 0.75},${half} ${-half * 0.75},${half} ${-half},0`}
          fill={fill}
          stroke={stroke}
          strokeWidth="2"
          transform={transform}
        />
      );
    case "plus":
      return (
        <path
          d={`M ${-size * 0.15} ${-half} H ${size * 0.15} V ${-size * 0.15} H ${half} V ${size * 0.15} H ${size * -0.15} V ${half} H ${-size * 0.15} V ${size * 0.15} H ${-half} V ${-size * 0.15} H ${-size * 0.15} Z`}
          fill={fill}
          stroke={stroke}
          strokeWidth="2"
          transform={transform}
        />
      );
    case "star":
      return (
        <polygon
          points="0,-24 7,-7 25,-7 10,3 16,21 0,10 -16,21 -10,3 -25,-7 -7,-7"
          fill={fill}
          stroke={stroke}
          strokeWidth="2"
          transform={transform}
        />
      );
    case "lShape":
      return (
        <path
          d={`M ${-half} ${-half} H ${-size * 0.08} V ${size * 0.08} H ${half} V ${half} H ${-half} Z`}
          fill={fill}
          stroke={stroke}
          strokeLinejoin="round"
          strokeWidth="2"
          transform={transform}
        />
      );
    case "arrow":
      return (
        <path
          d={`M ${-size * 0.12} ${half} V ${size * 0.12} H ${-half} L 0 ${-half} L ${half} ${size * 0.12} H ${size * 0.12} V ${half} Z`}
          fill={fill}
          stroke={stroke}
          strokeLinejoin="round"
          strokeWidth="2"
          transform={transform}
        />
      );
    case "turnHalf":
      return (
        <g transform={transform}>
          <path d="M -24 -8 A26 26 0 1 1 12 24" fill="none" stroke={stroke} strokeLinecap="round" strokeWidth="6" />
          <polygon points="10,18 30,24 14,36" fill={stroke} />
        </g>
      );
    case "mirrorHorizontal":
      return (
        <g transform={transform}>
          <line x1="-34" y1="0" x2="34" y2="0" stroke={stroke} strokeDasharray="5 5" strokeWidth="4" />
          <polygon points="0,-34 16,-10 -16,-10" fill={fill} stroke={stroke} strokeLinejoin="round" strokeWidth="2" />
          <polygon points="0,34 16,10 -16,10" fill="none" stroke={stroke} strokeLinejoin="round" strokeWidth="2" />
        </g>
      );
    case "circle":
    default:
      return <circle cx={x} cy={y} r={half} fill={fill} stroke={stroke} strokeWidth="2" />;
  }
}

function Dot({ position }: { position: DotPosition }) {
  const positions: Record<DotPosition, { x: number; y: number }> = {
    "upper-left": { x: 26, y: 26 },
    "upper-right": { x: 74, y: 26 },
    "lower-left": { x: 26, y: 74 },
    "lower-right": { x: 74, y: 74 },
    center: { x: 50, y: 50 }
  };
  const point = positions[position];

  return <circle cx={point.x} cy={point.y} r="7" fill="#f8fafc" stroke="#20242a" strokeWidth="3" />;
}

function getPositions(count: number) {
  if (count === 1) {
    return [{ x: 50, y: 50, size: 48 }];
  }

  const layouts: Record<number, Array<{ x: number; y: number }>> = {
    2: [
      { x: 34, y: 50 },
      { x: 66, y: 50 }
    ],
    3: [
      { x: 50, y: 28 },
      { x: 32, y: 68 },
      { x: 68, y: 68 }
    ],
    4: [
      { x: 32, y: 32 },
      { x: 68, y: 32 },
      { x: 32, y: 68 },
      { x: 68, y: 68 }
    ],
    5: [
      { x: 30, y: 30 },
      { x: 70, y: 30 },
      { x: 50, y: 50 },
      { x: 30, y: 70 },
      { x: 70, y: 70 }
    ],
    6: [
      { x: 28, y: 28 },
      { x: 50, y: 28 },
      { x: 72, y: 28 },
      { x: 28, y: 70 },
      { x: 50, y: 70 },
      { x: 72, y: 70 }
    ],
    7: [
      { x: 28, y: 25 },
      { x: 50, y: 25 },
      { x: 72, y: 25 },
      { x: 38, y: 52 },
      { x: 62, y: 52 },
      { x: 38, y: 76 },
      { x: 62, y: 76 }
    ],
    8: [
      { x: 24, y: 24 },
      { x: 50, y: 24 },
      { x: 76, y: 24 },
      { x: 34, y: 48 },
      { x: 66, y: 48 },
      { x: 24, y: 74 },
      { x: 50, y: 74 },
      { x: 76, y: 74 }
    ],
    9: [
      { x: 24, y: 24 },
      { x: 50, y: 24 },
      { x: 76, y: 24 },
      { x: 24, y: 50 },
      { x: 50, y: 50 },
      { x: 76, y: 50 },
      { x: 24, y: 76 },
      { x: 50, y: 76 },
      { x: 76, y: 76 }
    ]
  };

  return layouts[count].map((point) => ({ ...point, size: count > 4 ? 17 : 24 }));
}
