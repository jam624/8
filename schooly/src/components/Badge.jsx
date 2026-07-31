const COLOR_MAP = {
  green: 'bg-green-light text-green-dark dark:bg-green/15 dark:text-green',
  blue: 'bg-blue-light text-blue dark:bg-blue/15 dark:text-blue',
  amber: 'bg-amber-light text-amber dark:bg-amber/15 dark:text-amber',
  red: 'bg-red-light text-red dark:bg-red/15 dark:text-red',
  purple: 'bg-purple-light text-purple dark:bg-purple/15 dark:text-purple',
  cyan: 'bg-cyan-light text-cyan dark:bg-cyan/15 dark:text-cyan',
  gray: 'bg-gray-100 text-gray-600 dark:bg-slate-700 dark:text-slate-300',
};

export default function Badge({ color = 'gray', children }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${COLOR_MAP[color] || COLOR_MAP.gray}`}>
      {children}
    </span>
  );
}
