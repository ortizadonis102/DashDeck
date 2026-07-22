import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/blog/inventory-management-small-business")({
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
            <span>July 10, 2026</span>
            <span>·</span>
            <span>5 min read</span>
          </div>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#1e3a5f]">
            Simple Inventory Management for Small Businesses
          </h1>

          <div className="prose prose-lg mt-10 max-w-none text-gray-700 leading-relaxed space-y-6">
            <p>
              Inventory management sounds like something only warehouses and retail chains need to worry about. But if your business handles any physical products — whether you're a baker tracking ingredients, a boutique owner managing stock, or a maker selling handcrafted goods — keeping track of what you have (and what you're about to run out of) is essential to keeping your business running smoothly.
            </p>

            <h2 className="text-2xl font-semibold text-[#1e3a5f] mt-10 mb-4">You Don't Need an ERP System</h2>
            <p>
              Walk into any enterprise software demo and you'll hear about ERP systems — massive platforms that manage inventory, supply chains, accounting, HR, and everything else under one roof. They cost thousands per month, take months to implement, and require dedicated staff to maintain them. For a small business with a few dozen or even a few hundred SKUs, that's massive overkill.
            </p>
            <p>
              The truth is, most small businesses need about 10% of what an ERP offers — but they need that 10% to work really well. You need to know what's in stock, what's running low, and when to reorder. Everything else is noise.
            </p>

            <h2 className="text-2xl font-semibold text-[#1e3a5f] mt-10 mb-4">The Real Cost of Poor Inventory Tracking</h2>
            <p>
              Running out of a popular item is more than just a missed sale. It damages your reputation, sends customers to competitors, and creates a ripple effect: you rush a reorder, pay expedited shipping, and stress about when it'll arrive. Meanwhile, you might be overstocked on slow-moving items, tying up cash that could be used elsewhere.
            </p>
            <p>
              The sweet spot is an inventory system that gives you clear visibility without demanding constant attention. You want to glance at a dashboard and immediately see which items are critically low — not wade through spreadsheets or guess based on shelf appearance.
            </p>

            <h2 className="text-2xl font-semibold text-[#1e3a5f] mt-10 mb-4">Key Features of a Good Inventory Tracker</h2>

            <h3 className="text-xl font-semibold text-[#1e3a5f] mt-8 mb-3">Low-Stock Alerts</h3>
            <p>
              This is the single most important feature. Set a minimum threshold for each item, and the tracker flags anything that drops below it — with a visual alert you can't miss. No more discovering you're out of packing tape right when you need to ship an order.
            </p>

            <h3 className="text-xl font-semibold text-[#1e3a5f] mt-8 mb-3">Quick Add and Adjust</h3>
            <p>
              Inventory changes constantly. You receive new stock, fulfill orders, discover damaged items, or do a physical count that reveals discrepancies. Your tracker should make it fast to add new products and adjust quantities — ideally in one-click or with a simple form, not through a multi-step wizard.
            </p>

            <h3 className="text-xl font-semibold text-[#1e3a5f] mt-8 mb-3">CSV Export</h3>
            <p>
              When you need to share inventory data with an accountant, a supplier, or a business partner, CSV export is invaluable. It lets you pull your data into any spreadsheet program for analysis, or hand it off without giving anyone access to your actual tracker.
            </p>

            <h3 className="text-xl font-semibold text-[#1e3a5f] mt-8 mb-3">Search and Filter</h3>
            <p>
              As your product list grows, scrolling becomes impractical. A search bar and category filters let you jump to any item instantly. This seems small — until you have 200 products and a customer is asking about one specific SKU over the phone.
            </p>

            <h2 className="text-2xl font-semibold text-[#1e3a5f] mt-10 mb-4">Why Local Storage Matters</h2>
            <p>
              Many inventory tools store your data in the cloud, which means a monthly subscription fee and the risk of a data breach. A browser-based inventory tracker that uses local storage keeps your data on your own machine. It works offline — so you can check stock levels from your laptop even when the internet is down — and there are no ongoing costs.
            </p>
            <p>
              For a small business, that combination of privacy and simplicity is hard to beat. You install nothing, sign up for nothing, and pay once.
            </p>

            <h2 className="text-2xl font-semibold text-[#1e3a5f] mt-10 mb-4">Getting Started</h2>
            <p>
              Begin by listing every product you carry, even the ones that seem obvious. Set conservative low-stock thresholds at first — you can always tighten them later once you see how quickly items move. Make it a habit to adjust quantities when you receive shipments and fulfill orders. Within a week, you'll have a clear, real-time picture of your inventory that you can trust.
            </p>
            <p>
              Good inventory management doesn't require complexity. It requires consistency and the right tool — one that stays out of your way and gives you the information you need at a glance.
            </p>
          </div>

          <div className="mt-12 rounded-2xl border border-[#1e3a5f]/20 bg-blue-50/50 p-8">
            <p className="text-lg font-semibold text-[#1e3a5f]">Take control of your stock.</p>
            <p className="mt-2 text-gray-600">
              The Inventory Tracker gives you low-stock alerts, CSV export, and simple quantity management — all in a single file that stays on your computer.
            </p>
            <a
              href="/#templates"
              className="mt-4 inline-block rounded-lg bg-[#1e3a5f] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#152d4a]"
            >
              Try the Inventory Tracker →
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
