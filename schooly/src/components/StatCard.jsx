import { useEffect, useRef, useState } from 'react';

const COLOR_MAP = {
  green: 'bg-green-light text-green dark:bg-green/15',
  blue: 'bg-blue-light text-blue dark:bg-blue/15',
  amber: 'bg-amber-light text-amber dark:bg-amber/15',
  red: 'bg-red-light text-red dark:bg-red/15',
  purple: 'bg-purple-light text-purple dark:bg-purple/15',
  cyan: 'bg-cyan-light text-cyan dark:bg-cyan/15',
};

export default function StatCard({ icon, label, value, color = 'green', trend, prefix = '', suffix = '' }) {
  const numeric = typeof value === 'number';
  const [display, setDisplay] = useState(numeric ? 0 : value);
  const ref = useRef(null);

  useEffect(() => {
    if (!numeric) return;
    let frame;
    const duration = 900;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setDisplay(Math.floor(progress * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, numeric]);

  return (
    <div ref={ref} className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-gray-100 dark:border-slate-700 p-5 flex items-start justify-between hover:shadow-md transition">
      <div>
        <p className="text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wide">{label}</p>
        <p className="text-2xl font-bold text-gray-800 dark:text-slate-100 mt-1.5">
          {prefix}{numeric ? display.toLocaleString() : display}{suffix}
        </p>
        {trend && (
          <p className={`text-xs mt-1.5 font-medium flex items-center gap-1 ${trend.startsWith('-') ? 'text-red' : 'text-green'}`}>
            <i className={`fas fa-arrow-${trend.startsWith('-') ? 'down' : 'up'} text-[10px]`}></i>
            {trend}
          </p>
        )}
      </div>
      <div className={`w-11 h-11 rounded-lg flex items-center justify-center text-lg flex-shrink-0 ${COLOR_MAP[color] || COLOR_MAP.green}`}>
        <i className={`fas fa-${icon}`}></i>
      </div>
    </div>
  );
}
