import React, {useMemo} from 'react';

interface ConfettiBurstProps {
  activeKey: number;
  count?: number;
}

const COLORS = ['#FACC15', '#22C55E', '#38BDF8', '#F43F5E', '#FB923C', '#A78BFA'];

export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({activeKey, count = 28}) => {
  const pieces = useMemo(() => {
    if (activeKey === 0) return [];
    return Array.from({length: count}).map((_, i) => {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 90 + Math.random() * 190;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist + 140;
      const rot = (Math.random() > 0.5 ? 1 : -1) * (240 + Math.random() * 480);
      const size = 10 + Math.random() * 10;
      const color = COLORS[i % COLORS.length];
      const delay = Math.random() * 120;
      const duration = 780 + Math.random() * 450;
      const isCircle = i % 3 === 0;
      return {id: `${activeKey}_${i}`, dx, dy, rot, size, color, delay, duration, isCircle};
    });
  }, [activeKey, count]);

  if (!activeKey) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-50 overflow-hidden flex items-center justify-center"
      aria-hidden="true"
    >
      {pieces.map((p) => (
        <span
          key={p.id}
          style={
            {
              width: `${p.size}px`,
              height: `${p.isCircle ? p.size : p.size * 0.65}px`,
              backgroundColor: p.color,
              borderRadius: p.isCircle ? '9999px' : '4px',
              '--dx': `${p.dx}px`,
              '--dy': `${p.dy}px`,
              '--rot': `${p.rot}deg`,
              animation: `confettiFall ${p.duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${p.delay}ms forwards`,
            } as React.CSSProperties
          }
          className="block absolute shadow-sm"
        />
      ))}
    </div>
  );
};
