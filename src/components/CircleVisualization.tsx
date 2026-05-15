import { useEffect, useRef, useState } from 'react';
import type { Domain } from '../lib/domains';
import type { DayState } from '../lib/state';
import DomainMarker from './DomainMarker';
import RingLabel from './RingLabel';

type Props = {
  todayState: DayState;
  cleanDays: number;
  onDomainTap: (d: Domain) => void;
  coreDomain: Domain;
  innerDomains: Domain[];
  middleDomains: Domain[];
  outerDomains: Domain[];
};

export default function CircleVisualization({
  todayState,
  cleanDays,
  onDomainTap,
  coreDomain,
  innerDomains,
  middleDomains,
  outerDomains,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(320);

  useEffect(() => {
    if (!containerRef.current) return;
    const measure = () => {
      const el = containerRef.current;
      if (!el) return;
      const available = Math.min(el.clientWidth, el.clientHeight) - 70;
      setSize(Math.max(240, Math.min(460, available)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  const coreDone = !!todayState[coreDomain.id]?.done;
  const coreSize = size * 0.34;

  const innerR = size * 0.32;
  const middleR = size * 0.42;
  const outerR = size * 0.5;

  // SVG geometry
  const viewBox = 100;
  const cx = 50;
  const cy = 50;
  const innerRadiusSvg = 32;
  const middleRadiusSvg = 42;
  const outerRadiusSvg = 50;

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center">
      <div className="relative" style={{ width: size, height: size }}>
        {/* SVG rings + ring labels */}
        <svg
          viewBox={`0 0 ${viewBox} ${viewBox}`}
          className="absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          <circle cx={cx} cy={cy} r={outerRadiusSvg} fill="none" stroke="#5c4f3a" strokeWidth="0.4" />
          <circle cx={cx} cy={cy} r={middleRadiusSvg} fill="none" stroke="#8a7250" strokeWidth="0.4" />
          <circle cx={cx} cy={cy} r={innerRadiusSvg} fill="none" stroke="#b8956b" strokeWidth="0.4" />

          <RingLabel cx={cx} cy={cy} r={outerRadiusSvg} text="OUTER" angle={-90} color="#5c4f3a" />
          <RingLabel cx={cx} cy={cy} r={middleRadiusSvg} text="MID" angle={-90} color="#8a7250" />
          <RingLabel cx={cx} cy={cy} r={innerRadiusSvg} text="INNER" angle={-90} color="#b8956b" />
        </svg>

        {/* Outer ring — top (angle 90 = right, so we use -90 to place at top; but we already have ring label at top.
            Place the outer domain marker at right (0°) for clarity. */}
        {outerDomains.map((d) => (
          <DomainMarker
            key={d.id}
            domain={d}
            angle={0}
            radius={outerR}
            size={Math.max(46, size * 0.14)}
            done={!!todayState[d.id]?.done}
            ringColor="#5c4f3a"
            onTap={onDomainTap}
            labelDir="up"
          />
        ))}

        {/* Middle ring — bottom-left, bottom-right */}
        {middleDomains.map((d, i) => {
          const angle = i === 0 ? 210 : 330;
          return (
            <DomainMarker
              key={d.id}
              domain={d}
              angle={angle}
              radius={middleR}
              size={Math.max(46, size * 0.135)}
              done={!!todayState[d.id]?.done}
              ringColor="#8a7250"
              onTap={onDomainTap}
              labelDir="down"
            />
          );
        })}

        {/* Inner ring — top, bottom-right, bottom-left */}
        {innerDomains.map((d, i) => {
          const angles = [-90, 30, 150];
          return (
            <DomainMarker
              key={d.id}
              domain={d}
              angle={angles[i]}
              radius={innerR}
              size={Math.max(44, size * 0.125)}
              done={!!todayState[d.id]?.done}
              ringColor="#b8956b"
              onTap={onDomainTap}
              labelDir="down"
            />
          );
        })}

        {/* Core */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <button
            onClick={() => onDomainTap(coreDomain)}
            className="block group"
            aria-label="Core"
            style={{ width: coreSize, height: coreSize }}
          >
            <div
              className={`w-full h-full rounded-full border flex flex-col items-center justify-center transition ${
                coreDone
                  ? 'bg-circle-core/15 border-circle-core/70 text-circle-core'
                  : 'bg-stone-950 border-stone-700 text-stone-300 group-hover:border-circle-core/50'
              }`}
            >
              <div className="text-[9px] tracking-[0.3em] text-stone-500">§ CORE</div>
              <div className="text-lg tracking-[0.2em] mt-1">
                {String(cleanDays).padStart(3, '0')}
              </div>
              <div className="text-[9px] tracking-[0.3em] mt-1 text-stone-500">
                {coreDone ? 'HELD' : 'T+ DAYS'}
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
