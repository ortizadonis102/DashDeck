import { createFileRoute, useSearch } from "@tanstack/react-router";
import { useState } from "react";

type SearchParams = {
  product?: string;
};

export const Route = createFileRoute("/thank-you")({
  validateSearch: (search: Record<string, unknown>): SearchParams => {
    return {
      product: (search.product as string) || undefined,
    };
  },
  component: ThankYou,
});

interface TemplateInfo {
  name: string;
  file: string;
  icon: string;
  description: string;
}

const templateLookup: Record<string, TemplateInfo> = {
  "invoice-tracker": {
    name: "Invoice Tracker",
    file: "/invoice-tracker.html",
    icon: "📄",
    description: "Create, track, and mark invoices as paid.",
  },
  "expense-tracker": {
    name: "Expense Tracker",
    file: "/expense-tracker.html",
    icon: "💳",
    description: "Log expenses by category and see monthly totals.",
  },
  "profit-calculator": {
    name: "Profit Calculator",
    file: "/profit-calculator.html",
    icon: "📊",
    description: "Revenue minus expenses with clear charts.",
  },
  "employee-scheduler": {
    name: "Employee Scheduler",
    file: "/employee-scheduler.html",
    icon: "📅",
    description: "Weekly shift planner with drag-to-assign.",
  },
  "inventory-tracker": {
    name: "Inventory Tracker",
    file: "/inventory-tracker.html",
    icon: "📦",
    description: "Track stock levels with low-stock alerts.",
  },
  "sales-dashboard": {
    name: "Sales Dashboard",
    file: "/sales-dashboard.html",
    icon: "💼",
    description: "Deals pipeline, revenue projection, and conversion rates.",
  },
  "time-tracker": {
    name: "Time Tracker",
    file: "/time-tracker.html",
    icon: "⏱",
    description: "Track hours by project and client with a running timer.",
  },
  "client-manager": {
    name: "Client/CRM Manager",
    file: "/client-manager.html",
    icon: "👥",
    description: "Manage contacts, communication logs, and client relationships.",
  },
  "daily-planner": {
    name: "Daily Planner",
    file: "/daily-planner.html",
    icon: "📋",
    description: "Plan your day with priorities, task lists, and notes.",
  },
};

/** All 9 templates in display order, for the bundle case. */
const allTemplates: TemplateInfo[] = [
  templateLookup["invoice-tracker"],
  templateLookup["expense-tracker"],
  templateLookup["profit-calculator"],
  templateLookup["employee-scheduler"],
  templateLookup["inventory-tracker"],
  templateLookup["sales-dashboard"],
  templateLookup["time-tracker"],
  templateLookup["client-manager"],
  templateLookup["daily-planner"],
];

function DownloadCard({ item }: { item: TemplateInfo }) {
  return (
    <a
      key={item.file}
      href={item.file}
      download
      className="group flex flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:border-[#1e3a5f] hover:shadow-md"
    >
      <div className="flex items-center gap-3">
        <span className="text-3xl" role="img" aria-label={item.name}>
          {item.icon}
        </span>
        <div>
          <h3 className="font-semibold text-[#1e3a5f] group-hover:text-[#2a5588]">
            {item.name}
          </h3>
          <p className="text-sm text-gray-500">{item.description}</p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-end">
        <span className="inline-flex items-center gap-1 rounded-lg bg-[#1e3a5f] px-4 py-2 text-sm font-semibold text-white transition-colors group-hover:bg-[#2a5588]">
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          Download
        </span>
      </div>
    </a>
  );
}

function ThankYou() {
  const { product } = useSearch({ from: "/thank-you" });
  const isBundle = product === "bundle";
  const singleTemplate = product ? templateLookup[product] : null;

  // Download link helpers
  const getDownloadLink = (): string => {
    if (singleTemplate) return `https://dashdeck.ctonew.app${singleTemplate.file}`;
    return "https://dashdeck.ctonew.app/templates/";
  };

  const getProductName = (): string =>
    singleTemplate?.name || (isBundle ? "Full Bundle" : "DashDeck");

  const downloadUrl = getDownloadLink();
  const productName = getProductName();

  const mailtoHref = `mailto:?subject=${encodeURIComponent(
    `DashDeck Download — ${productName}`
  )}&body=${encodeURIComponent(
    `Here's your download link:\n\n${downloadUrl}\n\nThank you for your purchase!`
  )}`;

  // Copy-to-clipboard state
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(downloadUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Clipboard API unavailable — fallback silently
    }
  };

  // Determine what to show
  let downloadsToShow: TemplateInfo[] | null = null;
  if (isBundle) {
    downloadsToShow = allTemplates;
  } else if (singleTemplate) {
    downloadsToShow = [singleTemplate];
  }

  // Heading text
  const heading = isBundle
    ? "Your Complete Dashboard Bundle"
    : singleTemplate
    ? `Your ${singleTemplate.name} Dashboard`
    : "Thank You for Your Purchase!";

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* ── Header ── */}
      <header className="border-b border-gray-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="/" className="text-xl font-bold tracking-tight text-[#1e3a5f]">
            DashDeck
          </a>
          <nav className="flex gap-6 text-sm font-medium text-gray-600">
            <a href="/#templates" className="transition-colors hover:text-[#1e3a5f]">
              Templates
            </a>
            <a href="/tools" className="transition-colors hover:text-[#1e3a5f]">
              Free Tools
            </a>
            <a href="/blog" className="transition-colors hover:text-[#1e3a5f]">
              Blog
            </a>
          </nav>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="bg-gradient-to-b from-[#1e3a5f] to-[#2a5588] py-20 text-white">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <span className="text-5xl">🎉</span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            {heading}
          </h1>
          {downloadsToShow ? (
            <p className="mt-4 text-lg text-blue-100">
              Your dashboard{downloadsToShow.length > 1 ? "s are" : " is"} ready.
              Download below and start using {downloadsToShow.length > 1 ? "them" : "it"} right away.
            </p>
          ) : (
            <p className="mt-4 text-lg text-blue-100">
              Check your email for your download link. Need help?{" "}
              <a href="mailto:support@dashdeck.app" className="underline">
                Contact support
              </a>
              .
            </p>
          )}
        </div>
      </section>

      {/* If we have downloads to show, render the instructions + grid */}
      {downloadsToShow ? (
        <>
          {/* ── Instructions ── */}
          <section className="py-12">
            <div className="mx-auto max-w-3xl px-6">
              <div className="rounded-2xl border border-blue-100 bg-blue-50 p-8">
                <h2 className="text-xl font-semibold text-[#1e3a5f]">📥 How to Use Your Template{downloadsToShow.length > 1 ? "s" : ""}</h2>
                <ol className="mt-4 space-y-3 text-sm leading-relaxed text-gray-700">
                  <li className="flex gap-3">
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#1e3a5f] text-xs font-bold text-white">
                      1
                    </span>
                    <span>
                      <strong>Download</strong> the HTML file{downloadsToShow.length > 1 ? "s" : ""} below.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#1e3a5f] text-xs font-bold text-white">
                      2
                    </span>
                    <span>
                      <strong>Open it</strong> in any browser — Chrome, Firefox, Safari, or Edge (even
                      offline!).
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#1e3a5f] text-xs font-bold text-white">
                      3
                    </span>
                    <span>
                      <strong>Your data stays on your machine.</strong> Everything is saved in your
                      browser's local storage. No servers, no cloud — just you and your data.
                    </span>
                  </li>
                </ol>
              </div>
            </div>
          </section>

          {/* ── Downloads ── */}
          <section className="bg-gray-50 py-16">
            <div className="mx-auto max-w-6xl px-6">
              <h2 className="text-center text-3xl font-bold tracking-tight text-[#1e3a5f]">
                Your Dashboard Download{downloadsToShow.length > 1 ? "s" : ""}
              </h2>
              <p className="mt-2 text-center text-gray-600">
                Click any template to download and start using it immediately.
              </p>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {downloadsToShow.map((item) => (
                  <DownloadCard key={item.file} item={item} />
                ))}
              </div>
            </div>
          </section>
        </>
      ) : (
        /* ── Generic fallback: no product param or unrecognized ── */
        <section className="py-24">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-10">
              <span className="text-5xl">📧</span>
              <h2 className="mt-4 text-2xl font-bold text-[#1e3a5f]">
                Check Your Email
              </h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Your download link has been sent to your email address. Please check
                your inbox (and spam folder) for a message from DashDeck with your
                download link.
              </p>
              <p className="mt-6 text-sm text-gray-500">
                Need help?{" "}
                <a
                  href="mailto:support@dashdeck.app"
                  className="text-[#1e3a5f] font-medium underline hover:text-[#2a5588]"
                >
                  Contact support
                </a>
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ── Email Backup ── */}
      {downloadsToShow && (
        <section className="bg-white py-16">
          <div className="mx-auto max-w-xl px-6">
            <div className="rounded-2xl border border-gray-200 p-8 text-center">
              <span className="text-4xl">📧</span>
              <h2 className="mt-3 text-2xl font-bold text-[#1e3a5f]">
                Get a backup copy
              </h2>
              <p className="mt-2 text-gray-600">
                We recommend emailing yourself a backup link so you never lose access.
              </p>

              <a
                href={mailtoHref}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#1e3a5f] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2a5588]"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                📩 Email me a backup link
              </a>

              <div className="mt-8 border-t border-gray-100 pt-6">
                <p className="text-sm font-medium text-gray-500">
                  Or copy your download link:
                </p>
                <div className="mt-3 flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 p-2">
                  <code className="flex-1 truncate px-2 text-left text-xs text-gray-700">
                    {downloadUrl}
                  </code>
                  <button
                    onClick={handleCopyLink}
                    className="flex-shrink-0 rounded-md bg-white px-3 py-1.5 text-xs font-medium text-[#1e3a5f] shadow-sm ring-1 ring-inset ring-gray-300 transition-colors hover:bg-gray-100 active:bg-gray-200"
                  >
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
              </div>
            </div>

            {/* Hidden data for team lead to monitor purchases */}
            <div
              data-email-pending="true"
              className="hidden"
              data-product={product || ""}
              data-product-name={productName}
              data-download-url={downloadUrl}
            />
          </div>
        </section>
      )}

      {/* ── Help ── */}
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-2xl font-bold text-[#1e3a5f]">Need Help?</h2>
          <p className="mt-3 text-gray-600">
            If you have any questions or run into issues, we're here to help. Reach out and we'll get
            back to you as soon as possible.
          </p>
          <p className="mt-4">
            <a
              href="mailto:support@dashdeck.app"
              className="text-[#1e3a5f] font-medium underline hover:text-[#2a5588]"
            >
              support@dashdeck.app
            </a>
          </p>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-gray-200 bg-gray-50 py-10">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <p className="text-sm font-medium text-gray-700">
            DashDeck — Simple tools for real businesses
          </p>
          <p className="mt-6 text-xs text-gray-400">
            © {new Date().getFullYear()} DashDeck. All rights reserved.
          </p>
        </div>
      </footer>

      {/* ── Toast Notification ── */}
      {copied && (
        <div className="fixed bottom-6 right-6 z-50 animate-slide-in-right">
          <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-white px-5 py-3 shadow-lg">
            <span className="text-lg">✅</span>
            <div>
              <p className="text-sm font-semibold text-gray-900">Link copied!</p>
              <p className="text-xs text-gray-500">Paste it wherever you need it.</p>
            </div>
            <button
              onClick={() => setCopied(false)}
              className="ml-2 text-gray-400 hover:text-gray-600"
              aria-label="Dismiss"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
