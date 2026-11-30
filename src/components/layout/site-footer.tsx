import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto shrink-0 border-t bg-background px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-3 text-center">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
            <li>
              <Link
                href="/privacy"
                className="text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                Privacy Policy
              </Link>
            </li>

            <li>
              <Link
                href="/terms"
                className="text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                Terms of Service
              </Link>
            </li>

            <li>
              <a
                href="mailto:support@timemetrics.app"
                className="text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                support@timemetrics.app
              </a>
            </li>
          </ul>
        </nav>

        <p className="text-muted-foreground text-xs">
          &copy; 2026 TimeMetrics
        </p>
      </div>
    </footer>
  );
}
