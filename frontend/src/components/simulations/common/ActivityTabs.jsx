"use client";

export default function ActivityTabs({
  activities = [],
  activeId,
  onChange,
  showDescription = true,
  className = "",
}) {
  if (!Array.isArray(activities) || activities.length === 0) return null;

  const activeActivity =
    activities.find((act) => act.id === activeId) || activities[0];

  return (
    <div className={`space-y-2.5 ${className}`}>
      <div
        role="tablist"
        aria-label="Các hoạt động thí nghiệm"
        className="flex flex-wrap gap-2"
      >
        {activities.map((act, index) => {
          const isActive = act.id === activeActivity.id;
          return (
            <button
              key={act.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange?.(act.id)}
              className={`cursor-pointer rounded-xl border px-3.5 py-2 text-left text-xs font-semibold transition-colors sm:text-sm ${
                isActive
                  ? "border-primary bg-primary text-white shadow-xs"
                  : "border-border bg-surface text-text-secondary hover:border-primary/40 hover:bg-secondary-light hover:text-primary-dark"
              }`}
            >
              <span className="mr-1.5 opacity-80">{index + 1}.</span>
              {act.shortTitle || act.title}
            </button>
          );
        })}
      </div>

      {showDescription && activeActivity?.description && (
        <div className="rounded-xl border border-border/80 bg-secondary-light/60 px-4 py-2.5 text-xs leading-relaxed text-text-secondary sm:text-sm">
          <span className="font-bold text-primary-dark">
            {activeActivity.title}:{" "}
          </span>
          {activeActivity.description}
        </div>
      )}
    </div>
  );
}
