type Props = {
  cx: number;
  cy: number;
  r: number;
  text: string;
  angle: number;
  color: string;
};

export default function RingLabel({ cx, cy, r, text, angle, color }: Props) {
  const rad = (angle * Math.PI) / 180;
  const x = cx + Math.cos(rad) * r;
  const y = cy + Math.sin(rad) * r;
  const width = text.length * 2.6 + 3;
  const height = 4;
  return (
    <g>
      <rect
        x={x - width / 2}
        y={y - height / 2}
        width={width}
        height={height}
        fill="#0d0c0a"
      />
      <text
        x={x}
        y={y}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="2.4"
        fontFamily="JetBrains Mono, ui-monospace, monospace"
        letterSpacing="0.3"
        fill={color}
      >
        {text}
      </text>
    </g>
  );
}
