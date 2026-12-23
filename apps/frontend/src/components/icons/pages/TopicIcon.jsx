export default function TopicIcon({ topic, className }) {
  const colors = [
    'bg-pink-500',
    'bg-indigo-500',
    'bg-amber-500',
    'bg-emerald-500',
    'bg-violet-500',
  ];
  const color = colors[Math.abs(Number(topic.id.split('-').pop()) || 0) % colors.length];

  return (
    <span
      className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-medium text-secondary ${color} ${className ?? ''}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
      {topic.name}
    </span>
  );
}
