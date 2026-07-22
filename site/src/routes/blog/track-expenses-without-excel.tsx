import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/blog/track-expenses-without-excel")({
  component: Article,
});

function Article() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="border-b border-gray-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="/" className="text-xl font-bold tracking-tight text-[#1e3a5f]">DashDeck</a>
          <nav className="flex gap-6 text-sm font-medium text-gray-600">
            <a href="/#templates" className="hover:text-[#1e3a5f]">Templates</a>
            <a href="/blog" className="text-[#1e3a5f]">Blog</a>
          </nav>
        </div>
      </header>

      <article className="py-16">
        <div className="mx-auto max-w-3xl px-6">
          <Link to="/blog" className="mb-8 inline-block text-sm text-[#1e3a5f] hover:underline">
            ← Back to Blog
          </Link>
          <div className="flex items-center gap-3 text-sm text-gray-400">
            <span>July 15, 2026</span>
            <span>·</span>
            <span>3 min read</span>
          </div>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#1e3a5f]">
            How to Track Business Expenses Without Excel
          </h1>

          <div className="prose prose-lg mt-10 max-w-none text-gray-700 leading-relaxed space-y-6">
            <p>
              For decades, Excel has been the default tool for tracking business expenses. It's available on practically every computer, it's flexible, and most people know the basics. But spreadsheets come with hidden costs that compound as your business grows — and in 2026, there are far better options.
            </p>

            <h2 className="text-2xl font-semibold text-[#1e3a5f] mt-10 mb-4">The Hidden Problems with Spreadsheets</h2>
            <p>
              First, spreadsheets are fragile. One accidental keystroke can overwrite a formula, corrupt a cell reference, or delete months of data. Version control becomes a nightmare — you end up with files named "Expenses_FINAL_v3_actuallyFINAL.xlsx" littering your desktop. And when you share a spreadsheet with your accountant or business partner, there's no guarantee they won't accidentally break something.
            </p>
            <p>
              Second, spreadsheets don't enforce structure. You can type anything anywhere — plain text where a number belongs, the wrong date format, a category that doesn't match your existing scheme. That flexibility becomes a liability when you're trying to get a clear picture of your spending.
            </p>
            <p>
              Finally, spreadsheets require discipline. You have to remember to open the file, navigate to the right tab, find the right row, and enter data in the right columns. After a long day of running your business, that's often the last thing you want to do.
            </p>

            <h2 className="text-2xl font-semibold text-[#1e3a5f] mt-10 mb-4">A Better Approach: Purpose-Built Expense Trackers</h2>
            <p>
              A dedicated expense tracker solves all of these problems at once. It gives you structured fields for amount, date, category, and notes — so you can't accidentally format something wrong. It shows you monthly totals and category breakdowns automatically, without formulas you have to build and maintain. And because it's designed for exactly this task, it's faster to use: open it, enter the expense, and you're done.
            </p>
            <p>
              Modern expense trackers also support recurring expenses. Your monthly SaaS subscriptions, rent, insurance — enter them once and they appear automatically each month. That saves time and ensures you never forget to log a regular cost.
            </p>

            <h2 className="text-2xl font-semibold text-[#1e3a5f] mt-10 mb-4">What to Look For in an Expense Tracker</h2>
            <p>
              You want something that loads instantly, works offline, and keeps your data on your own machine — not on a cloud server you don't control. Categorization should be flexible so you can group expenses the way your accountant prefers. A clean monthly view with totals by category helps you spot trends: maybe your software subscriptions are creeping up, or your travel costs spike every quarter.
            </p>
            <p>
              Export is another underrated feature. When tax season arrives, you want to hand your accountant a clean CSV file — not a messy spreadsheet with merged cells and broken formulas.
            </p>

            <h2 className="text-2xl font-semibold text-[#1e3a5f] mt-10 mb-4">The Privacy Advantage</h2>
            <p>
              One often-overlooked benefit of a browser-based expense tracker is privacy. Your financial data never leaves your computer. It's stored in your browser's local storage — no cloud, no third-party servers, no data breach risk. For sole proprietors and small business owners handling sensitive financial information, that peace of mind matters.
            </p>

            <h2 className="text-2xl font-semibold text-[#1e3a5f] mt-10 mb-4">Start Simple, Stay Consistent</h2>
            <p>
              The best expense tracking system is the one you actually use. Start with basic categories — office supplies, software, travel, meals, marketing — and add more as you need them. The key is consistency: log expenses when they happen, not at the end of the month when you're piecing together receipts from memory.
            </p>
            <p>
              If you're ready to move beyond spreadsheets, a lightweight, purpose-built tool can transform expense tracking from a dreaded chore into a quick daily habit. And when next year's tax deadline rolls around, you'll be glad you made the switch.
            </p>
          </div>

          <div className="mt-12 rounded-2xl border border-[#1e3a5f]/20 bg-blue-50/50 p-8">
            <p className="text-lg font-semibold text-[#1e3a5f]">Ditch the spreadsheet.</p>
            <p className="mt-2 text-gray-600">
              Try the Expense Tracker — log expenses by category, see monthly totals, and keep your data private. No subscription required.
            </p>
            <a
              href="/#templates"
              className="mt-4 inline-block rounded-lg bg-[#1e3a5f] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#152d4a]"
            >
              Try the Expense Tracker →
            </a>
          </div>
        </div>
      </article>

      <footer className="border-t border-gray-200 bg-gray-50 py-10">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <p className="text-sm font-medium text-gray-700">DashDeck — Simple tools for real businesses</p>
        </div>
      </footer>
    </div>
  );
}
