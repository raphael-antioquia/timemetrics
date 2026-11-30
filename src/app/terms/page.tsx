import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service · TimeMetrics",
  description:
    "Review the terms and conditions for using TimeMetrics.",
};

export default function TermsPage() {
  return (
    <main className="flex-1 bg-background px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <header className="border-b pb-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm font-medium uppercase tracking-wide">
              TimeMetrics
            </p>

            <Link
              href="/"
              className="text-muted-foreground text-sm font-medium transition-colors hover:text-foreground"
            >
              Back to TimeMetrics
            </Link>
          </div>

          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Terms of Service
          </h1>

          <p className="text-muted-foreground mt-2 text-sm">
            Last updated:{" "}
            <time dateTime="2026-11-29">
              November 29, 2026
            </time>
          </p>
        </header>

        <article className="mt-8 space-y-8 text-sm leading-relaxed sm:text-base">
          <p>
            By using TimeMetrics, you agree to these
            Terms of Service.
          </p>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              About TimeMetrics
            </h2>

            <p>
              TimeMetrics is a free, independently
              maintained time-tracking and productivity
              application.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              Your account
            </h2>

            <p>
              You are responsible for maintaining the
              confidentiality of your account credentials
              and for activity performed through your
              account.
            </p>

            <p>
              You retain ownership of the activity and
              time-tracking information you provide.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              Acceptable use
            </h2>

            <p>You agree not to:</p>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Attempt to access another user&apos;s
                account or information without authorization.
              </li>
              <li>
                Interfere with the security, availability,
                or normal operation of the application.
              </li>
              <li>
                Abuse, exploit, or deliberately overload
                the service.
              </li>
              <li>
                Use TimeMetrics for unlawful purposes.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              Service availability
            </h2>

            <p>
              TimeMetrics is provided free of charge on
              an as-is and as-available basis.
            </p>

            <p>
              Features may change or be discontinued.
              Uninterrupted availability, accuracy, and
              permanent data retention are not guaranteed.
            </p>

            <p>
              You should not rely on TimeMetrics as the
              sole record of important business, financial,
              or personal information.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              Account suspension and termination
            </h2>

            <p>
              We may suspend or terminate accounts where
              reasonably necessary to prevent abuse,
              protect the service, or comply with
              applicable law.
            </p>

            <p>
              You may request deletion of your account by
              contacting{" "}
              <a
                href="mailto:support@timemetrics.app"
                className="font-medium underline underline-offset-4"
              >
                support@timemetrics.app
              </a>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              Privacy
            </h2>

            <p>
              Our{" "}
              <Link
                href="/privacy"
                className="font-medium underline underline-offset-4"
              >
                Privacy Policy
              </Link>{" "}
              explains how we collect, use, and protect
              your information.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              Limitation of liability
            </h2>

            <p>
              To the extent permitted by applicable law,
              TimeMetrics and its operator are not
              responsible for losses resulting from
              service interruptions, inaccurate information,
              data loss, or inability to use the
              application.
            </p>

            <p>
              Nothing in these terms excludes rights or
              protections that cannot lawfully be excluded.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              Governing law
            </h2>

            <p>
              These terms are governed by the applicable
              laws of Ontario and Canada, subject to any
              mandatory legal protections that apply to you.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              Changes to these terms
            </h2>

            <p>
              These terms may be updated as the application
              evolves. The latest version will be available
              on this page.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              Contact
            </h2>

            <p>
              For questions or concerns, contact:
            </p>

            <a
              href="mailto:support@timemetrics.app"
              className="font-medium underline underline-offset-4"
            >
              support@timemetrics.app
            </a>
          </section>
        </article>
      </div>
    </main>
  );
}

