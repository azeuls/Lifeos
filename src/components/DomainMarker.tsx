import { Check } from 'lucide-react';
import type { Domain } from '../lib/domains';

type Props = {
  domain: Domain;
  angle: number;
  radius: number;
  size: number;
  done: boolean;
  ringColor: string;
  onTap: (d: Domain) => void;
  labelDir: 'up' | 'down';
};

export default function DomainMarker({
  domain,
  angle,
  radius,
  size,
  done,
  ringColor,
  onTap,
  labelDir,
}: Props) {
  const Icon = domain.icon;
  const rad = (angle * Math.PI) / 180;
  const dx = Math.cos(rad) * radius;
  const dy = Math.sin(rad) * radius;

  const labelStyle: React.CSSProperties =
    labelDir === 'up'
      ? {
          bottom: '100%',
          marginBottom: '6px',
          left: '50%',
          transform: 'translateX(-50%)',
        }
      : {
          top: '100%',
          marginTop: '6px',
          left: '50%',
          transform: 'translateX(-50%)',
        };

  return (
    <button
      onClick={() => onTap(domain)}
      className="absolute top-1/2 left-1/2 group"
      style={{
        transform: `translate(-50%, -50%) translate(${dx}px, ${dy}px)`,
      }}
      aria-label={`Open ${domain.label}`}
    >
      <div
        className={`rounded-full border flex items-center justify-center transition ${
          done
            ? 'bg-stone-900 border-circle-core text-circle-core'
            : 'bg-stone-950 border-stone-700 text-stone-400 group-hover:text-stone-100 group-hover:border-stone-500'
        }`}
        style={{
          width: size,
          height: size,
          borderColor: done ? ringColor : undefined,
          color: done ? ringColor : undefined,
        }}
      >
        {done ? <Check size={size * 0.4} strokeWidth={2.2} /> : <Icon size={size * 0.42} />}
      </div>
      <div
        className="absolute whitespace-nowrap text-[9px] tracking-[0.25em] flex items-center gap-1 px-1.5 py-0.5 rounded-sm bg-circle-bg/95 border border-stone-900"
        style={labelStyle}
      >
        <span className="text-stone-600">{domain.code}</span>
        <span className="text-stone-300">{domain.label}</span>
      </div>
    </button>
  );
}
