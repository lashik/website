export function AuthSplitShell({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <div className="relative hidden w-1/2 flex-col justify-between bg-mp-auth-left p-10 lg:flex">
        <div>
          <div className="flex items-center gap-2">
            <div className="size-10 rounded-full bg-mp-border" />
            <span className="text-xl font-semibold">MyPlanzo</span>
          </div>
          <p className="mt-6 max-w-sm text-lg text-mp-muted">All your plans in one place</p>
        </div>
        <div className="relative mx-auto aspect-square w-4/5 max-w-md">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-mp-panel to-mp-sidebar shadow-mp-card" />
          <div className="absolute bottom-4 left-4 right-4 top-1/3 rounded-xl bg-white/80 p-4 text-xs text-mp-muted shadow-inner">
            Calendar &amp; events illustration placeholder
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-center bg-mp-panel px-6 py-12 sm:px-12">
        <div className="mx-auto w-full max-w-md">
          <h1 className="text-2xl font-semibold text-mp-charcoal">{title}</h1>
          {subtitle ? <p className="mt-2 text-sm text-mp-muted">{subtitle}</p> : null}
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
