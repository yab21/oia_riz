import { cn } from "@/lib/utils";

interface PageLayoutProps {
  children: React.ReactNode;
  className?: string;
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "full";
  padding?: "none" | "sm" | "md" | "lg";
}

const maxWidthClasses = {
  sm: "max-w-2xl",
  md: "max-w-4xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
  "2xl": "max-w-screen-2xl",
  full: "max-w-none",
};

const paddingClasses = {
  none: "",
  sm: "px-4 py-6",
  md: "px-6 py-8",
  lg: "px-8 py-12",
};

export function PageLayout({
  children,
  className,
  maxWidth = "xl",
  padding = "md",
}: PageLayoutProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full",
        maxWidthClasses[maxWidth],
        paddingClasses[padding],
        className
      )}
    >
      {children}
    </div>
  );
}

// Layout pour les pages avec hero section
export function HeroPageLayout({
  hero,
  children,
  className,
}: {
  hero: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("min-h-screen", className)}>
      {/* Hero Section */}
      <section className="relative">{hero}</section>

      {/* Main Content */}
      <main>
        <PageLayout>{children}</PageLayout>
      </main>
    </div>
  );
}

// Layout pour les pages de contenu
export function ContentPageLayout({
  title,
  subtitle,
  breadcrumbs,
  children,
  sidebar,
  className,
}: {
  title: string;
  subtitle?: string;
  breadcrumbs?: React.ReactNode;
  children: React.ReactNode;
  sidebar?: React.ReactNode;
  className?: string;
}) {
  return (
    <PageLayout className={cn("space-y-8", className)}>
      {/* Header */}
      <div className="space-y-4">
        {breadcrumbs && (
          <div className="text-muted-foreground text-sm">{breadcrumbs}</div>
        )}

        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight lg:text-4xl">
            {title}
          </h1>
          {subtitle && (
            <p className="text-muted-foreground text-lg">{subtitle}</p>
          )}
        </div>
      </div>

      {/* Content */}
      <div
        className={cn("grid gap-8", sidebar ? "lg:grid-cols-4" : "grid-cols-1")}
      >
        <main className={cn(sidebar ? "lg:col-span-3" : "col-span-1")}>
          {children}
        </main>

        {sidebar && <aside className="lg:col-span-1">{sidebar}</aside>}
      </div>
    </PageLayout>
  );
}

// Layout pour les grilles de contenu
export function GridPageLayout({
  title,
  subtitle,
  filters,
  children,
  className,
}: {
  title: string;
  subtitle?: string;
  filters?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <PageLayout className={cn("space-y-8", className)}>
      {/* Header */}
      <div className="space-y-6">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold tracking-tight lg:text-4xl">
            {title}
          </h1>
          {subtitle && (
            <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
              {subtitle}
            </p>
          )}
        </div>

        {filters && (
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            {filters}
          </div>
        )}
      </div>

      {/* Grid Content */}
      <div>{children}</div>
    </PageLayout>
  );
}
