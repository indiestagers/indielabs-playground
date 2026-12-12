import Link from "next/link";
import { withBase } from "@/lib/withBase";

/**
 * A moved page on the static export, where next.config redirects() can't run.
 * The server build answers these paths with real 308s before this renders.
 * meta refresh (no JS needed) plus a replace() so Back skips this page.
 */
export function StaticRedirect({ to, label }: { to: string; label: string }) {
  const href = withBase(to);
  return (
    <main className="flex min-h-[60svh] items-center justify-center px-6 pt-24">
      <meta httpEquiv="refresh" content={`0;url=${href}`} />
      <script
        dangerouslySetInnerHTML={{ __html: `location.replace(${JSON.stringify(href)})` }}
      />
      <p className="text-ink-300">
        This page moved to <Link href={to} className="underline underline-offset-4">{label}</Link>.
      </p>
    </main>
  );
}
