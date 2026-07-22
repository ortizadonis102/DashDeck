import { createFileRoute, Link } from "@tanstack/react-router";

const articles = [
  {
    slug: "freelancer-dashboards",
    title: "5 Dashboards Every Freelancer Needs in 2026",
    date: "2026-07-20",
    excerpt: "From invoicing to time tracking, these are the essential dashboards that keep your freelance business running smoothly.",
    readTime: "4 min read",
  },
  {
    slug: "track-expenses-without-excel",
    title: "How to Track Business Expenses Without Excel",
    date: "2026-07-15",
    excerpt: "Spreadsheets are fragile and error-prone. Here's a better way to track your business expenses using browser-based tools.",
    readTime: "3 min read",
  },
  {
    slug: "inventory-management-small-business",
    title: "Simple Inventory Management for Small Businesses",
    date: "2026-07-10",
    excerpt: "You don't need an expensive ERP system. A simple inventory tracker with low-stock alerts can save your business.",
    readTime: "5 min read",
  },
  {
    slug: "profit-tracking-solopreneurs",
    title: "Profit Tracking for Solopreneurs: Know Your Numbers",
    date: "2026-07-05",
    excerpt: "Revenue is vanity, profit is sanity. Learn how to track your profit margins with simple, effective tools.",
    readTime: "4 min read",
  },
];

export const Route = createFileRoute("/blog/")({
  component: BlogIndex,
});

function BlogIndex() {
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
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="text-4xl font-bold tracking-tight text-[#1e3a5f]">Blog</h1>
          <p className="mt-4 text-lg text-gray-600">Tips and guides for running a smarter small business.</p>
          <div className="mt-12 space-y-8">
            {articles.map((a) => (
              <Link key={a.slug} to={`/blog/${a.slug}`} className="block rounded-2xl border border-gray-200 p-6 transition-all hover:shadow-md hover:border-[#1e3a5f]/30">
                <div className="flex items-center gap-3 text-sm text-gray-400">
                  <span>{a.date}</span>
                  <span>·</span>
                  <span>{a.readTime}</span>
                </div>
                <h2 className="mt-2 text-xl font-semibold text-[#1e3a5f]">{a.title}</h2>
                <p className="mt-2 text-gray-600">{a.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <footer className="border-t border-gray-200 bg-gray-50 py-10">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <p className="text-sm font-medium text-gray-700">DashDeck — Simple tools for real businesses</p>
        </div>
      </footer>
    </div>
  );
}
