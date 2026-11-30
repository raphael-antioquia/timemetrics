import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy · TimeMetrics",
  description:
    "Learn how TimeMetrics collects, uses, and protects your information.",
};

export default function PrivacyPage() {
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
            Privacy Policy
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
            TimeMetrics is a time-tracking and productivity
            application operated by an independent developer
            in Ontario, Canada. The operator is responsible
            for the handling of personal information and
            responding to privacy inquiries.
          </p>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              Information we collect
            </h2>

            <p>
              When you use TimeMetrics, we may collect:
            </p>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                Your email address and account information.
              </li>
              <li>Your timezone preferences.</li>
              <li>
                Activities and time entries you create.
              </li>
              <li>
                Technical and diagnostic information
                necessary to operate, secure, and
                troubleshoot the application.
              </li>
              <li>
                Information you voluntarily provide when
                contacting support.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              How we use your information
            </h2>

            <p>We use your information to:</p>

            <ul className="list-disc space-y-2 pl-6">
              <li>Create and manage your account.</li>
              <li>
                Provide time-tracking and productivity
                reporting features.
              </li>
              <li>
                Maintain application security and reliability.
              </li>
              <li>Diagnose technical problems.</li>
              <li>
                Respond to support and privacy requests.
              </li>
            </ul>

            <p>
              We do not sell your personal information or
              use it for advertising.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              Cookies and browser storage
            </h2>

            <p>
              TimeMetrics uses authentication cookies to
              maintain your login session and local browser
              storage to preserve active timer state.
            </p>

            <p>
              We do not use advertising cookies or
              third-party visitor-tracking analytics.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              Third-party service providers
            </h2>

            <p>
              TimeMetrics uses the following services to
              operate:
            </p>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Vercel:</strong> Application hosting
                and infrastructure, including standard
                request and infrastructure logs.
              </li>

              <li>
                <strong>Supabase:</strong> Authentication
                and database storage.
              </li>

              <li>
                <strong>Sentry:</strong> Error monitoring
                and performance diagnostics.
              </li>

              <li>
                <strong>Resend:</strong> Account-related
                transactional emails.
              </li>

              <li>
                <strong>ImprovMX:</strong> Support email
                forwarding.
              </li>

              <li>
                <strong>Google (Gmail):</strong> Storage
                and handling of support correspondence.
              </li>
            </ul>

            <p>
              Technical and diagnostic information may
              include IP addresses, error messages,
              device information, approximate geographic
              information, and information contained in
              application or database errors.
            </p>

            <p>
              These providers may process or store
              information outside Canada, where different
              privacy laws may apply.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              Data retention and account deletion
            </h2>

            <p>
              We retain account and time-tracking
              information while your account remains active,
              or as otherwise necessary to operate the
              service and comply with applicable legal
              obligations.
            </p>

            <p>
              You may request account deletion by emailing{" "}
              <a
                href="mailto:support@timemetrics.app"
                className="font-medium underline underline-offset-4"
              >
                support@timemetrics.app
              </a>
              .
            </p>

            <p>
              Account deletion requests should be submitted
              from the email address associated with your
              account. We may request additional
              confirmation before processing your request.
            </p>

            <p>
              After verifying your identity, we aim to
              delete your account and associated records
              from the live application database within
              30 days.
            </p>

            <p>
              Historical backups, diagnostic logs, and
              correspondence may be retained separately
              according to applicable retention
              requirements and provider policies.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              Data security
            </h2>

            <p>
              We use authentication, database access
              controls, and other reasonable technical
              safeguards to protect your information.
              However, no online service can guarantee
              absolute security.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              Your privacy choices
            </h2>

            <p>
              You may contact us to request access to,
              correction of, or deletion of your personal
              information, subject to applicable law.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              Changes to this policy
            </h2>

            <p>
              This policy may be updated as TimeMetrics
              evolves. The latest version will be available
              on this page.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              Contact
            </h2>

            <p>
              For privacy questions, concerns, or account
              deletion requests, contact:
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
