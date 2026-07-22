import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/thank-you")({
  component: ThankYou,
});

interface DownloadItem {
  name: string;
  file: string;
  icon: string;
  description: string;
}

const downloads: DownloadItem[] = [
  {
    name: "Daily Planner",
    file: "/daily-planner.html",
    icon: "📋",
    description: "Plan your day with priorities, task lists, and notes.",
  },
  {
    name: "Invoice Tracker",
    file: "/invoice-tracker.html",
    icon: "📄",
    description: "Create, track, and mark invoices as paid.",
  },
  {
    name: "Expense Tracker",
    file: "/expense-tracker.html",
    icon: "💳",
    description: "Log expenses by category and see monthly totals.",
  },
  {
    name: "Profit Calculator",
    file: "/profit-calculator.html",
    icon: "📊",
    description: "Revenue minus expenses with clear charts.",
  },
  {
    name: "Time Tracker",
    file: "/time-tracker.html",
    icon: "⏱",
    description: "Track hours by project and client with a running timer.",
  },
  {
    name: "Employee Scheduler",
    file: "/employee-scheduler.html",
    icon: "📅",
    description: "Weekly shift planner with drag-to-assign.",
  },
  {
    name: "Inventory Tracker",
    file: "/inventory-tracker.html",
    icon: "📦",
    description: "Track stock levels with low-stock alerts.",
  },
  {
    name: "Client/CRM Manager",
    file: "/client-manager.html",
    icon: "👥",
    description: "Manage contacts, communication logs, and client relationships.",
  },
  {
    name: "Sales Dashboard",
    file: "/sales-dashboard.html",
    icon: "💼",
    description: "Deals pipeline, revenue projection, and conversion rates.",
  },
];

function ThankYou() {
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
            Thank You for Your Purchase!
          </h1>
          <p className="mt-4 text-lg text-blue-100">
            Your dashboards are ready. Download them below and start using them right away.
          </p>
        </div>
      </section>

      {/* ── Instructions ── */}
      <section className="py-12">
        <div className="mx-auto max-w-3xl px-6">
          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-8">
            <h2 className="text-xl font-semibold text-[#1e3a5f]">📥 How to Use Your Templates</h2>
            <ol className="mt-4 space-y-3 text-sm leading-relaxed text-gray-700">
              <li className="flex gap-3">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#1e3a5f] text-xs font-bold text-white">
                  1
                </span>
                <span>
                  <strong>Download</strong> the HTML file for each template below.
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
            Your Dashboard Downloads
          </h2>
          <p className="mt-2 text-center text-gray-600">
            Click any template to download and start using it immediately.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {downloads.map((item) => (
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
            ))}
          </div>
        </div>
      </section>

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
    </div>
  );
}
