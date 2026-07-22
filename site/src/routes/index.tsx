import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  component: Home,
});

interface Template {
  id: string;
  name: string;
  description: string;
  price: string;
  link: string | null;
  screenshot: string | null;
  icon: string;
  badges: string[];
}

const templates: Template[] = [
  {
    id: "daily-planner",
    name: "Daily Planner",
    description:
      "Plan your day with priorities, task lists, and notes. Clean, simple, and completely free.",
    price: "Free",
    link: null,
    screenshot: "/screenshots/daily-planner.png",
    icon: "📋",
    badges: ["Free Forever"],
  },
  {
    id: "invoice-tracker",
    name: "Invoice Tracker",
    description:
      "Create, track, and mark invoices as paid. Keep your billing organized without the subscription fees.",
    price: "$35",
    link: "https://buy.stripe.com/5kQ9ATe0Ubh1d9Tavxc3m0b",
    screenshot: "/screenshots/invoice-tracker.png",
    icon: "📄",
    badges: ["Recurring", "3 Styles", "Time Import"],
  },
  {
    id: "expense-tracker",
    name: "Expense Tracker",
    description:
      "Log expenses by category and see monthly totals. Know exactly where your money goes.",
    price: "$25",
    link: "https://buy.stripe.com/eVqdR90a4cl5gm58npc3m07",
    screenshot: "/screenshots/expense-tracker.png",
    icon: "💳",
    badges: ["Recurring"],
  },
  {
    id: "profit-calculator",
    name: "Profit Calculator",
    description:
      "Revenue minus expenses with clear charts. See your bottom line at a glance.",
    price: "$25",
    link: "https://buy.stripe.com/dRm4gzbSMfxhd9T479c3m02",
    screenshot: "/screenshots/profit-calculator.png",
    icon: "📊",
    badges: ["Custom Currency"],
  },
  {
    id: "time-tracker",
    name: "Time Tracker",
    description:
      "Track hours by project and client with a running timer. Export timesheets and sync with invoicing.",
    price: "$25",
    link: "https://buy.stripe.com/7sYfZh4qkgBlb1LgTVc3m09",
    screenshot: "/screenshots/time-tracker.png",
    icon: "⏱",
    badges: ["Running Timer", "Invoice Sync"],
  },
  {
    id: "employee-scheduler",
    name: "Employee Scheduler",
    description:
      "Weekly shift planner with drag-to-assign. Manage your team's schedule effortlessly.",
    price: "$30",
    link: "https://buy.stripe.com/6oU28rcWQ2Kv0n79rtc3m03",
    screenshot: "/screenshots/employee-scheduler.png",
    icon: "📅",
    badges: ["Print-Friendly"],
  },
  {
    id: "inventory-tracker",
    name: "Inventory Tracker",
    description:
      "Track stock levels with low-stock alerts. Never run out of what you need.",
    price: "$25",
    link: "https://buy.stripe.com/dRm28r2icbh1c5PdHJc3m04",
    screenshot: "/screenshots/inventory-tracker.png",
    icon: "📦",
    badges: ["CSV Export", "Low-Stock Alerts"],
  },
  {
    id: "client-manager",
    name: "Client/CRM Manager",
    description:
      "Manage contacts, communication logs, and client relationships. Tags, search, and CSV export.",
    price: "$25",
    link: "https://buy.stripe.com/eVq9AT9KE70L7PzgTVc3m0a",
    screenshot: "/screenshots/client-manager.png",
    icon: "👥",
    badges: ["Tags", "Comm Log"],
  },
  {
    id: "sales-dashboard",
    name: "Sales Dashboard",
    description:
      "Deals pipeline, revenue projection, and conversion rates. Close more deals with better visibility.",
    price: "$30",
    link: "https://buy.stripe.com/aFafZh0a41Grfi18npc3m05",
    screenshot: "/screenshots/sales-dashboard.png",
    icon: "💼",
    badges: ["Pipeline View"],
  },
];

const bundleLink = "https://buy.stripe.com/cNiaEXe0U4SD7Pz479c3m08";

function TemplatePlaceholder({ icon, name }: { icon: string; name: string }) {
  return (
    <div className="flex h-48 items-center justify-center rounded-t-xl bg-slate-100">
      <span className="text-5xl" role="img" aria-label={name}>
        {icon}
      </span>
    </div>
  );
}

function Home() {
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);

  useEffect(() => {
    // Quiz logic
    const answers: Record<string, string> = {};
    (window as any).answer = (q: string, a: string) => {
      answers[q] = a;
      const num = parseInt(q.replace("q", ""));
      const el = document.getElementById(q);
      if (el) el.classList.add("hidden");
      if (num < 4) {
        const next = document.getElementById("q" + (num + 1));
        if (next) next.classList.remove("hidden");
      } else {
        showResults();
      }
    };
    function showResults() {
      document.querySelectorAll(".quiz-step").forEach((s) => s.classList.add("hidden"));
      const recs: { name: string; desc: string }[] = [];
      if (answers.q1 === "yes")
        recs.push({
          name: "Time Tracker + Invoice Tracker",
          desc: "Track hours and bill clients seamlessly.",
        });
      if (answers.q2 === "yes")
        recs.push({
          name: "Inventory Tracker",
          desc: "Keep stock levels in check with low-stock alerts.",
        });
      if (answers.q3 === "yes")
        recs.push({
          name: "Employee Scheduler",
          desc: "Plan shifts and track coverage effortlessly.",
        });
      if (answers.q4 === "yes")
        recs.push({
          name: "Expense Tracker + Profit Calculator",
          desc: "Track spending and see your bottom line.",
        });
      if (recs.length === 0)
        recs.push({
          name: "Full Bundle",
          desc: "Get all 9 templates and be ready for anything.",
        });
      const recsEl = document.getElementById("quiz-recs");
      if (recsEl) {
        recsEl.innerHTML = recs
          .map(
            (r) =>
              '<div class="flex items-center justify-between rounded-lg bg-gray-50 p-3"><div><strong>' +
              r.name +
              '</strong><p class="text-sm text-gray-600">' +
              r.desc +
              "</p></div></div>",
          )
          .join("");
      }
      const resultsEl = document.getElementById("quiz-results");
      if (resultsEl) resultsEl.classList.remove("hidden");
    }

    // Email capture logic
    const form = document.getElementById("email-capture");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = form.querySelector<HTMLInputElement>('input[type="email"]');
        const email = input ? input.value.trim() : "";
        const msg = document.getElementById("email-message");
        if (msg) {
          msg.textContent = "✓ Sent! Check your inbox for the Daily Planner.";
          msg.classList.remove("hidden");
        }
        window.open("/daily-planner.html", "_blank");
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "DashDeck",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Any (Browser)",
            description:
              "Ready-to-run business dashboard templates for solopreneurs and small businesses. No backend required.",
            offers: {
              "@type": "Offer",
              price: "69.00",
              priceCurrency: "USD",
            },
          }),
        }}
      />
      {/* ── Navigation ── */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="text-xl font-bold tracking-tight text-[#1e3a5f]">
            DashDeck
          </a>
          <nav className="hidden gap-6 text-sm font-medium text-gray-600 sm:flex">
            <a href="#templates" className="transition-colors hover:text-[#1e3a5f]">
              Templates
            </a>
            <a href="#pricing" className="transition-colors hover:text-[#1e3a5f]">
              Pricing
            </a>
            <a href="/tools" className="transition-colors hover:text-[#1e3a5f]">
              Free Tools
            </a>
            <a href="/blog" className="transition-colors hover:text-[#1e3a5f]">
              Blog
            </a>
            <a
              href={bundleLink}
              className="rounded-lg bg-[#1e3a5f] px-4 py-2 text-white transition-colors hover:bg-[#152d4a]"
            >
              Get the Bundle
            </a>
          </nav>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#1e3a5f] to-[#2a5588] text-white">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Business Dashboards That Run in Your Browser
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-blue-100 sm:text-xl">
              No backend. No database. No subscription. Just download and go.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href="#templates"
                className="rounded-xl bg-white px-8 py-4 text-base font-semibold text-[#1e3a5f] shadow-lg transition-all hover:bg-blue-50 hover:shadow-xl"
              >
                See All Templates
              </a>
              <a
                href={bundleLink}
                className="rounded-xl border-2 border-white/30 px-8 py-4 text-base font-semibold text-white transition-all hover:border-white/60 hover:bg-white/10"
              >
                Buy Full Bundle — $69 <span className="text-blue-300">(Save $151)</span>
              </a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 h-16 w-full bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* ── Value Proposition ── */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight text-[#1e3a5f] sm:text-4xl">
            Why DashDeck?
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            <div className="rounded-2xl border border-gray-200 p-8 text-center transition-shadow hover:shadow-md">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                💻
              </div>
              <h3 className="mt-5 text-lg font-semibold text-[#1e3a5f]">No Backend Required</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                All your data is stored securely in your browser's localStorage. No servers, no
                cloud — your data stays with you.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 p-8 text-center transition-shadow hover:shadow-md">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                💰
              </div>
              <h3 className="mt-5 text-lg font-semibold text-[#1e3a5f]">One-Time Purchase</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                Pay once, use forever. No monthly subscriptions, no hidden fees. Just a simple, fair
                price.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 p-8 text-center transition-shadow hover:shadow-md">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                📥
              </div>
              <h3 className="mt-5 text-lg font-semibold text-[#1e3a5f]">Download &amp; Use</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                Each dashboard is a single HTML file. Download it, open it in any browser, and start
                working — even offline.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Quiz ── */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight text-[#1e3a5f] sm:text-4xl">
            Not Sure Where to Start?
          </h2>
          <p className="mt-4 text-center text-gray-600">
            Answer 4 quick questions and we'll recommend the perfect templates for your business.
          </p>

          <div
            id="quiz"
            className="mx-auto mt-10 max-w-lg rounded-2xl bg-white p-8 shadow-sm border border-gray-200"
          >
            {/* Question 1 */}
            <div id="q1" className="quiz-step">
              <p className="font-semibold text-gray-900">Do you bill clients for your time?</p>
              <div className="mt-4 flex gap-3">
                <button
                  onClick={() => (window as any).answer("q1", "yes")}
                  className="quiz-btn rounded-xl border-2 border-gray-200 px-6 py-3 font-medium hover:border-[#1e3a5f] hover:text-[#1e3a5f]"
                >
                  Yes
                </button>
                <button
                  onClick={() => (window as any).answer("q1", "no")}
                  className="quiz-btn rounded-xl border-2 border-gray-200 px-6 py-3 font-medium hover:border-[#1e3a5f] hover:text-[#1e3a5f]"
                >
                  No
                </button>
              </div>
            </div>

            {/* Question 2 */}
            <div id="q2" className="quiz-step hidden">
              <p className="font-semibold text-gray-900">
                Do you manage physical products or inventory?
              </p>
              <div className="mt-4 flex gap-3">
                <button
                  onClick={() => (window as any).answer("q2", "yes")}
                  className="quiz-btn rounded-xl border-2 border-gray-200 px-6 py-3 font-medium hover:border-[#1e3a5f] hover:text-[#1e3a5f]"
                >
                  Yes
                </button>
                <button
                  onClick={() => (window as any).answer("q2", "no")}
                  className="quiz-btn rounded-xl border-2 border-gray-200 px-6 py-3 font-medium hover:border-[#1e3a5f] hover:text-[#1e3a5f]"
                >
                  No
                </button>
              </div>
            </div>

            {/* Question 3 */}
            <div id="q3" className="quiz-step hidden">
              <p className="font-semibold text-gray-900">
                Do you have employees or contractors to schedule?
              </p>
              <div className="mt-4 flex gap-3">
                <button
                  onClick={() => (window as any).answer("q3", "yes")}
                  className="quiz-btn rounded-xl border-2 border-gray-200 px-6 py-3 font-medium hover:border-[#1e3a5f] hover:text-[#1e3a5f]"
                >
                  Yes
                </button>
                <button
                  onClick={() => (window as any).answer("q3", "no")}
                  className="quiz-btn rounded-xl border-2 border-gray-200 px-6 py-3 font-medium hover:border-[#1e3a5f] hover:text-[#1e3a5f]"
                >
                  No
                </button>
              </div>
            </div>

            {/* Question 4 */}
            <div id="q4" className="quiz-step hidden">
              <p className="font-semibold text-gray-900">
                Do you track business expenses and profit?
              </p>
              <div className="mt-4 flex gap-3">
                <button
                  onClick={() => (window as any).answer("q4", "yes")}
                  className="quiz-btn rounded-xl border-2 border-gray-200 px-6 py-3 font-medium hover:border-[#1e3a5f] hover:text-[#1e3a5f]"
                >
                  Yes
                </button>
                <button
                  onClick={() => (window as any).answer("q4", "no")}
                  className="quiz-btn rounded-xl border-2 border-gray-200 px-6 py-3 font-medium hover:border-[#1e3a5f] hover:text-[#1e3a5f]"
                >
                  No
                </button>
              </div>
            </div>
          </div>

          <div
            id="quiz-results"
            className="mx-auto mt-10 max-w-lg rounded-2xl bg-white p-8 shadow-sm border border-[#1e3a5f] hidden"
          >
            <p className="font-semibold text-[#1e3a5f]">🎯 Your Recommendations</p>
            <div id="quiz-recs" className="mt-4 space-y-3"></div>
            <a
              href="#templates"
              className="mt-6 inline-block rounded-xl bg-[#1e3a5f] px-6 py-3 text-white font-semibold"
            >
              View All Templates
            </a>
          </div>
        </div>
      </section>

      {/* ── Template Showcase ── */}
      <section id="templates" className="bg-gray-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight text-[#1e3a5f] sm:text-4xl">
            Template Library
          </h2>
          <p className="mt-4 text-center text-gray-600">
            Nine ready-to-run dashboards. One file each. No setup required.
          </p>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {templates.map((tpl) => (
              <div
                key={tpl.id}
                className="relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all hover:shadow-lg"
              >
                {tpl.id === "daily-planner" && (
                  <span className="absolute left-4 top-4 z-10 rounded-full bg-green-500 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow">
                    Free
                  </span>
                )}
                {tpl.screenshot ? (
                  <button
                    onClick={() => setSelectedTemplate(tpl)}
                    className="group relative h-48 w-full cursor-zoom-in overflow-hidden"
                    aria-label={`View ${tpl.name} screenshot`}
                  >
                    <img
                      src={tpl.screenshot}
                      alt={`${tpl.name} screenshot`}
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/30">
                      <span className="rounded-lg bg-black/40 px-3 py-1 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                        Click to preview
                      </span>
                    </div>
                  </button>
                ) : (
                  <TemplatePlaceholder icon={tpl.icon} name={tpl.name} />
                )}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold text-[#1e3a5f]">{tpl.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
                    {tpl.description}
                  </p>
                  {tpl.badges.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {tpl.badges.map((badge) => (
                        <span
                          key={badge}
                          className="inline-block rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                    <span className="text-2xl font-bold text-[#1e3a5f]">{tpl.price}</span>
                    {tpl.id === "daily-planner" ? (
                      <a
                        href="#free-planner"
                        className="rounded-lg bg-green-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-green-600"
                      >
                        Get It Free
                      </a>
                    ) : (
                      <a
                        href={tpl.link!}
                        className="rounded-lg bg-[#1e3a5f] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#152d4a]"
                      >
                        Buy Now
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Free Daily Planner Email Capture ── */}
      <section id="free-planner" className="bg-[#1e3a5f] py-20 text-white">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Get the Daily Planner — Free</h2>
          <p className="mt-4 text-lg text-blue-100">
            Enter your email and we'll send you the Daily Planner template instantly. No spam, ever.
          </p>
          <form id="email-capture" className="mt-8 mx-auto max-w-md flex gap-3">
            <input
              type="email"
              required
              placeholder="you@company.com"
              className="flex-1 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 border-0"
            />
            <button
              type="submit"
              className="rounded-xl bg-amber-400 px-6 py-3 font-semibold text-[#1e3a5f] hover:bg-amber-300 transition-colors"
            >
              Send It Free
            </button>
          </form>
          <p id="email-message" className="mt-4 text-blue-200 text-sm hidden">
            ✓ Sent! Check your inbox for the Daily Planner.
          </p>
          <p className="mt-3 text-xs text-blue-300/70">
            We'll send your planner and occasional tips. No spam, unsubscribe anytime.
          </p>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section id="pricing" className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight text-[#1e3a5f] sm:text-4xl">
            Simple Pricing
          </h2>
          <p className="mt-4 text-center text-gray-600">
            One price. Lifetime access. No recurring charges.
          </p>

          {/* Bundle Card */}
          <div className="mx-auto mt-12 max-w-lg">
            <div className="relative rounded-2xl border-2 border-[#1e3a5f] bg-gradient-to-b from-[#1e3a5f] to-[#2a5588] p-8 text-white shadow-xl">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-amber-400 px-4 py-1 text-xs font-bold uppercase tracking-wide text-[#1e3a5f]">
                Best Value
              </span>
              <h3 className="text-2xl font-bold">Full Bundle — All 9 Templates</h3>
              <p className="mt-2 text-blue-100">
                All 9 templates. Lifetime access + new templates added later.
              </p>
              <div className="mt-6">
                <span className="text-5xl font-bold">$69</span>
                <span className="ml-2 text-blue-200">one-time</span>
              </div>
              <p className="mt-1 text-blue-200 text-sm">Save $151 — that's 69% off</p>
              <ul className="mt-6 space-y-2 text-sm text-blue-100">
                {templates.map((tpl) => (
                  <li key={tpl.id} className="flex items-center gap-2">
                    <span className="text-blue-300">✓</span> {tpl.name}
                  </li>
                ))}
              </ul>
              <a
                href={bundleLink}
                className="mt-8 block rounded-xl bg-white px-6 py-4 text-center text-base font-semibold text-[#1e3a5f] shadow transition-all hover:bg-blue-50 hover:shadow-md"
              >
                Get the Full Bundle — $69
              </a>
            </div>
          </div>

          {/* Individual Pricing */}
          <div className="mt-16">
            <h3 className="text-center text-lg font-semibold text-gray-700">
              Or pick individual templates ($220 value)
            </h3>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {templates.map((tpl) => (
                <div
                  key={tpl.id}
                  className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-6 py-4 shadow-sm transition-all hover:shadow"
                >
                  <div>
                    <span className="font-medium text-gray-900">{tpl.name}</span>
                    <span className="ml-3 text-sm font-bold text-[#1e3a5f]">{tpl.price}</span>
                  </div>
                  {tpl.id === "daily-planner" ? (
                    <a
                      href="#free-planner"
                      className="rounded-lg border border-green-500 px-4 py-1.5 text-sm font-semibold text-green-600 transition-colors hover:bg-green-500 hover:text-white"
                    >
                      Free
                    </a>
                  ) : (
                    <a
                      href={tpl.link!}
                      className="rounded-lg border border-[#1e3a5f] px-4 py-1.5 text-sm font-semibold text-[#1e3a5f] transition-colors hover:bg-[#1e3a5f] hover:text-white"
                    >
                      Buy
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-gray-200 bg-gray-50 py-10">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <p className="text-sm font-medium text-gray-700">
            DashDeck — Simple tools for real businesses
          </p>
          <p className="mt-2 text-sm text-gray-500">
            Built with{" "}
            <a
              href="https://cto.new"
              className="underline transition-colors hover:text-gray-700"
            >
              cto.new
            </a>
          </p>
          <p className="mt-6 text-xs text-gray-400">
            © {new Date().getFullYear()} DashDeck. All rights reserved.
          </p>
        </div>
      </footer>

      {/* ── Lightbox Modal ── */}
      {selectedTemplate && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedTemplate(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-5xl overflow-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedTemplate(null)}
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/70"
              aria-label="Close preview"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Image */}
            {selectedTemplate.screenshot && (
              <img
                src={selectedTemplate.screenshot}
                alt={`${selectedTemplate.name} full screenshot`}
                className="w-full"
              />
            )}

            {/* Bottom bar */}
            <div className="flex items-center justify-between border-t border-gray-200 px-6 py-4">
              <div>
                <h3 className="text-lg font-bold text-[#1e3a5f]">
                  {selectedTemplate.name}
                </h3>
                <p className="text-sm text-gray-500">{selectedTemplate.description}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xl font-bold text-[#1e3a5f]">
                  {selectedTemplate.price}
                </span>
                {selectedTemplate.id === "daily-planner" ? (
                  <a
                    href="#free-planner"
                    onClick={() => setSelectedTemplate(null)}
                    className="rounded-lg bg-green-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-green-600"
                  >
                    Get It Free
                  </a>
                ) : (
                  <a
                    href={selectedTemplate.link!}
                    className="rounded-lg bg-[#1e3a5f] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#152d4a]"
                  >
                    Buy Now
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
