export function DashboardTopBar({
  title,
  subtitle,
  badge,
}: {
  title: string;
  subtitle?: string;
  badge?: string;
}) {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
          {subtitle ? (
            <p className="mt-1 text-sm text-gray-500">{subtitle}</p>
          ) : null}
        </div>
        {badge ? (
          <span className="mt-2 inline-flex w-fit items-center rounded-full bg-gray-900 px-3 py-1 text-xs font-medium text-white sm:mt-0">
            {badge}
          </span>
        ) : null}
      </div>
    </header>
  );
}
