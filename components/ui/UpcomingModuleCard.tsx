interface UpcomingModuleCardProps {
  index: string;
  title: string;
  description: string;
}

export function UpcomingModuleCard({ index, title, description }: UpcomingModuleCardProps) {
  return (
    <div className="flex flex-col gap-3 border border-dashed border-steel-700 bg-steel-900/40 p-5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-concrete-500">{index}</span>
        <span className="wh-label text-concrete-500">Prochain sprint</span>
      </div>
      <h3 className="font-display text-base uppercase tracking-[0.03em] text-paper-50">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-concrete-300">{description}</p>
    </div>
  );
}
