import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/blog/profit-tracking-solopreneurs")({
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
            <span>July 5, 2026</span>
            <span>·</span>
            <span>4 min read</span>
          </div>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#1e3a5f]">
            Profit Tracking for Solopreneurs: Know Your Numbers
          </h1>

          <div className="prose prose-lg mt-10 max-w-none text-gray-700 leading-relaxed space-y-6">
            <p>
              Here's a scenario that plays out every day: a solopreneur looks at their bank balance, sees it's higher than last month, and assumes they're doing fine. But revenue alone is a misleading metric. You can bring in six figures of revenue and still lose money if your expenses are even higher. Profit — the number left after subtracting every cost — is the only metric that tells the truth about your business health.
            </p>

            <h2 className="text-2xl font-semibold text-[#1e3a5f] mt-10 mb-4">Why Revenue Is a Trap</h2>
            <p>
              Revenue feels good because it's the biggest number. "I made $10,000 this month!" But if your software subscriptions, contractor payments, marketing spend, office rent, and transaction fees totaled $11,000, you actually lost $1,000. High revenue with low profit is a common pattern — especially for service-based solopreneurs who underestimate their costs.
            </p>
            <p>
              The fix is simple: track both revenue and expenses in one place, and calculate profit automatically. A profit calculator doesn't just show you a number — it shows you a trend. Is profit going up or down month over month? Are certain months consistently unprofitable? These patterns are invisible if you're only looking at revenue.
            </p>

            <h2 className="text-2xl font-semibold text-[#1e3a5f] mt-10 mb-4">The Three Numbers That Matter</h2>
            <p>
              Every solopreneur should know these three figures at all times:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Gross Revenue</strong> — total money coming in before any deductions.</li>
              <li><strong>Total Expenses</strong> — every cost, from the obvious (rent, software) to the subtle (payment processing fees, mileage, home office deduction).</li>
              <li><strong>Net Profit</strong> — revenue minus expenses. This is your actual take-home, the number that determines whether you can afford to hire help, invest in new equipment, or take a vacation.</li>
            </ul>
            <p>
              If you can see all three at a glance — and ideally, see how they change over time — you have the foundation for every important business decision.
            </p>

            <h2 className="text-2xl font-semibold text-[#1e3a5f] mt-10 mb-4">Why Monthly Tracking Wins</h2>
            <p>
              Many business owners wait until tax season to tally their profit. By then, it's too late to fix anything. If you discover in April that you lost money in January, February, and March, you've already made four months of bad decisions based on incomplete information.
            </p>
            <p>
              Monthly profit tracking lets you course-correct in real time. If your January profit margin is 12% instead of your target 20%, you can adjust February — increase prices, cut unnecessary subscriptions, or reduce contractor hours. That agility is the difference between a business that survives and one that thrives.
            </p>

            <h2 className="text-2xl font-semibold text-[#1e3a5f] mt-10 mb-4">Make It Visual</h2>
            <p>
              Numbers in a table are fine. Numbers in a chart are better. A profit calculator with built-in charts — revenue bars alongside expense bars, with a profit line overlay — makes trends immediately obvious. Your brain processes visual patterns far faster than it processes columns of digits. When you can see that your profit line has been dipping for three consecutive months, you don't need to analyze — you need to act.
            </p>
            <p>
              Look for a calculator that displays monthly breakdowns and supports custom currency symbols. If your business operates in euros, yen, or pesos, you shouldn't have to mentally translate from dollars every time you check your numbers.
            </p>

            <h2 className="text-2xl font-semibold text-[#1e3a5f] mt-10 mb-4">Build the Habit</h2>
            <p>
              Profit tracking only works if you do it consistently. Set aside 15 minutes at the end of each month to log revenue and expenses. Pair it with another monthly ritual — invoicing, reconciling bank statements, or reviewing goals — so it becomes automatic.
            </p>
            <p>
              The goal isn't to become an accountant. It's to have an honest, up-to-date picture of your business finances so you can make decisions with confidence. A simple profit calculator that takes minutes to update can transform how you think about your business — from guessing to knowing.
            </p>

            <h2 className="text-2xl font-semibold text-[#1e3a5f] mt-10 mb-4">The Bottom Line</h2>
            <p>
              Running a business without tracking profit is like driving without a fuel gauge. You might keep moving for a while, but eventually you'll run out of gas — and you won't see it coming. A dedicated profit calculator, paired with consistent monthly tracking, gives you the visibility you need to steer your business toward sustainable growth.
            </p>
          </div>

          <div className="mt-12 rounded-2xl border border-[#1e3a5f]/20 bg-blue-50/50 p-8">
            <p className="text-lg font-semibold text-[#1e3a5f]">Know your numbers.</p>
            <p className="mt-2 text-gray-600">
              The Profit Calculator shows your revenue, expenses, and net profit at a glance — with charts that make trends impossible to miss.
            </p>
            <a
              href="/#templates"
              className="mt-4 inline-block rounded-lg bg-[#1e3a5f] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#152d4a]"
            >
              Try the Profit Calculator →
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
