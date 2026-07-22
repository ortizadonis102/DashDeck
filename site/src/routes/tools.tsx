import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/tools")({
  component: Tools,
});

/* ──────────────────────────────────────────
   Calculator 1: Invoice Total Calculator
   ────────────────────────────────────────── */
function InvoiceTotalCalculator() {
  const [subtotal, setSubtotal] = useState("");
  const [taxRate, setTaxRate] = useState("");
  const [discount, setDiscount] = useState("");
  const [result, setResult] = useState<{
    taxAmount: number;
    discountAmount: number;
    total: number;
  } | null>(null);

  const calculate = () => {
    const st = parseFloat(subtotal) || 0;
    const tr = parseFloat(taxRate) || 0;
    const d = parseFloat(discount) || 0;
    const taxAmount = st * (tr / 100);
    const discountAmount = st * (d / 100);
    const total = st + taxAmount - discountAmount;
    setResult({ taxAmount, discountAmount, total });
  };

  const clear = () => {
    setSubtotal("");
    setTaxRate("");
    setDiscount("");
    setResult(null);
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-xl">
          🧾
        </span>
        <h2 className="text-xl font-bold text-[#1e3a5f]">Invoice Total Calculator</h2>
      </div>
      <p className="mb-6 text-sm text-gray-600">
        Quickly calculate the final total of an invoice including tax and discounts.
      </p>

      <div className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Subtotal ($)
          </label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={subtotal}
            onChange={(e) => setSubtotal(e.target.value)}
            placeholder="e.g. 1000.00"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#1e3a5f] focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Tax Rate (%)
          </label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={taxRate}
            onChange={(e) => setTaxRate(e.target.value)}
            placeholder="e.g. 8.5"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#1e3a5f] focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Discount (%)
          </label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={discount}
            onChange={(e) => setDiscount(e.target.value)}
            placeholder="e.g. 10"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#1e3a5f] focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>
        <div className="flex gap-3">
          <button
            onClick={calculate}
            className="flex-1 rounded-xl bg-[#1e3a5f] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2a5588]"
          >
            Calculate
          </button>
          <button
            onClick={clear}
            className="rounded-xl border border-gray-300 px-6 py-3 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50"
          >
            Clear
          </button>
        </div>
      </div>

      {result && (
        <div className="mt-6 rounded-xl bg-gradient-to-r from-[#1e3a5f] to-[#2a5588] p-6 text-white">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-blue-100">Tax Amount:</span>
              <span className="font-semibold">${result.taxAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-100">Discount:</span>
              <span className="font-semibold">-${result.discountAmount.toFixed(2)}</span>
            </div>
            <hr className="border-blue-400/30" />
            <div className="flex justify-between text-lg">
              <span className="font-bold">Final Total:</span>
              <span className="font-bold">${result.total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ──────────────────────────────────────────
   Calculator 2: Hourly Rate Calculator
   ────────────────────────────────────────── */
function HourlyRateCalculator() {
  const [annualIncome, setAnnualIncome] = useState("");
  const [hoursPerWeek, setHoursPerWeek] = useState("40");
  const [weeksPerYear, setWeeksPerYear] = useState("48");
  const [expenses, setExpenses] = useState("");
  const [result, setResult] = useState<{
    requiredIncome: number;
    totalHours: number;
    hourlyRate: number;
    monthlyIncome: number;
  } | null>(null);

  const calculate = () => {
    const income = parseFloat(annualIncome) || 0;
    const hrPerWk = parseFloat(hoursPerWeek) || 40;
    const wksPerYr = parseFloat(weeksPerYear) || 48;
    const exp = parseFloat(expenses) || 0;
    const requiredIncome = income + exp;
    const totalHours = hrPerWk * wksPerYr;
    const hourlyRate = totalHours > 0 ? requiredIncome / totalHours : 0;
    const monthlyIncome = requiredIncome / 12;
    setResult({ requiredIncome, totalHours, hourlyRate, monthlyIncome });
  };

  const clear = () => {
    setAnnualIncome("");
    setHoursPerWeek("40");
    setWeeksPerYear("48");
    setExpenses("");
    setResult(null);
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-xl">
          💵
        </span>
        <h2 className="text-xl font-bold text-[#1e3a5f]">Hourly Rate Calculator</h2>
      </div>
      <p className="mb-6 text-sm text-gray-600">
        Figure out the minimum hourly rate you need to hit your income goals — perfect for
        freelancers and consultants.
      </p>

      <div className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Desired Annual Income ($)
          </label>
          <input
            type="number"
            step="1"
            min="0"
            value={annualIncome}
            onChange={(e) => setAnnualIncome(e.target.value)}
            placeholder="e.g. 80000"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#1e3a5f] focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Billable Hours Per Week
          </label>
          <input
            type="number"
            step="1"
            min="1"
            max="168"
            value={hoursPerWeek}
            onChange={(e) => setHoursPerWeek(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 focus:border-[#1e3a5f] focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Weeks Per Year
          </label>
          <input
            type="number"
            step="1"
            min="1"
            max="52"
            value={weeksPerYear}
            onChange={(e) => setWeeksPerYear(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 focus:border-[#1e3a5f] focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Annual Business Expenses ($)
          </label>
          <input
            type="number"
            step="1"
            min="0"
            value={expenses}
            onChange={(e) => setExpenses(e.target.value)}
            placeholder="e.g. 5000"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#1e3a5f] focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>
        <div className="flex gap-3">
          <button
            onClick={calculate}
            className="flex-1 rounded-xl bg-[#1e3a5f] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2a5588]"
          >
            Calculate
          </button>
          <button
            onClick={clear}
            className="rounded-xl border border-gray-300 px-6 py-3 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50"
          >
            Clear
          </button>
        </div>
      </div>

      {result && (
        <div className="mt-6 rounded-xl bg-gradient-to-r from-[#1e3a5f] to-[#2a5588] p-6 text-white">
          <div className="text-center">
            <p className="text-sm text-blue-100">Your Minimum Hourly Rate</p>
            <p className="mt-1 text-4xl font-bold">${result.hourlyRate.toFixed(2)}</p>
            <p className="mt-1 text-sm text-blue-200">per hour</p>
          </div>
          <hr className="my-4 border-blue-400/30" />
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-blue-100">Required Annual Income:</span>
              <span className="font-semibold">
                ${result.requiredIncome.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-100">Monthly Target:</span>
              <span className="font-semibold">
                ${result.monthlyIncome.toLocaleString(undefined, {
                  maximumFractionDigits: 0,
                })}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-100">Total Billable Hours/Year:</span>
              <span className="font-semibold">{result.totalHours.toLocaleString()}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ──────────────────────────────────────────
   Calculator 3: Break-Even Calculator
   ────────────────────────────────────────── */
function BreakEvenCalculator() {
  const [fixedCosts, setFixedCosts] = useState("");
  const [variableCost, setVariableCost] = useState("");
  const [pricePerUnit, setPricePerUnit] = useState("");
  const [result, setResult] = useState<{
    contributionMargin: number;
    breakEvenUnits: number;
    breakEvenRevenue: number;
  } | null>(null);

  const calculate = () => {
    const fc = parseFloat(fixedCosts) || 0;
    const vc = parseFloat(variableCost) || 0;
    const ppu = parseFloat(pricePerUnit) || 0;
    const cm = ppu - vc;
    const beUnits = cm > 0 ? Math.ceil(fc / cm) : 0;
    const beRevenue = beUnits * ppu;
    setResult({ contributionMargin: cm, breakEvenUnits: beUnits, breakEvenRevenue: beRevenue });
  };

  const clear = () => {
    setFixedCosts("");
    setVariableCost("");
    setPricePerUnit("");
    setResult(null);
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-xl">
          📈
        </span>
        <h2 className="text-xl font-bold text-[#1e3a5f]">Break-Even Calculator</h2>
      </div>
      <p className="mb-6 text-sm text-gray-600">
        Find out how many units you need to sell to cover all your costs. Essential for pricing and
        business planning.
      </p>

      <div className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Fixed Costs ($)
          </label>
          <p className="mb-1 text-xs text-gray-400">
            Rent, salaries, insurance — costs that don't change with volume.
          </p>
          <input
            type="number"
            step="0.01"
            min="0"
            value={fixedCosts}
            onChange={(e) => setFixedCosts(e.target.value)}
            placeholder="e.g. 5000"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#1e3a5f] focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Variable Cost Per Unit ($)
          </label>
          <p className="mb-1 text-xs text-gray-400">
            Materials, labor, shipping — costs that scale with each unit.
          </p>
          <input
            type="number"
            step="0.01"
            min="0"
            value={variableCost}
            onChange={(e) => setVariableCost(e.target.value)}
            placeholder="e.g. 12.50"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#1e3a5f] focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Price Per Unit ($)
          </label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={pricePerUnit}
            onChange={(e) => setPricePerUnit(e.target.value)}
            placeholder="e.g. 29.99"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#1e3a5f] focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>
        <div className="flex gap-3">
          <button
            onClick={calculate}
            className="flex-1 rounded-xl bg-[#1e3a5f] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2a5588]"
          >
            Calculate
          </button>
          <button
            onClick={clear}
            className="rounded-xl border border-gray-300 px-6 py-3 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50"
          >
            Clear
          </button>
        </div>
      </div>

      {result && (
        <div className="mt-6 rounded-xl bg-gradient-to-r from-[#1e3a5f] to-[#2a5588] p-6 text-white">
          <div className="text-center">
            <p className="text-sm text-blue-100">Break-Even Point</p>
            <p className="mt-1 text-4xl font-bold">
              {result.breakEvenUnits.toLocaleString()} units
            </p>
            <p className="mt-1 text-sm text-blue-200">
              ${result.breakEvenRevenue.toLocaleString()} in revenue
            </p>
          </div>
          <hr className="my-4 border-blue-400/30" />
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-blue-100">Contribution Margin:</span>
              <span className="font-semibold">
                ${result.contributionMargin.toFixed(2)} / unit
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-100">Every unit after:</span>
              <span className="font-semibold">
                ${result.contributionMargin.toFixed(2)} profit
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ──────────────────────────────────────────
   Tools Page
   ────────────────────────────────────────── */
function Tools() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* ── Header ── */}
      <header className="border-b border-gray-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="/" className="text-xl font-bold tracking-tight text-[#1e3a5f]">
            DashDeck
          </a>
          <nav className="hidden gap-6 text-sm font-medium text-gray-600 sm:flex">
            <a href="/#templates" className="transition-colors hover:text-[#1e3a5f]">
              Templates
            </a>
            <a href="/tools" className="font-semibold text-[#1e3a5f]">
              Free Tools
            </a>
            <a href="/blog" className="transition-colors hover:text-[#1e3a5f]">
              Blog
            </a>
          </nav>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="bg-gradient-to-b from-[#1e3a5f] to-[#2a5588] py-16 text-white">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Free Business Calculators
          </h1>
          <p className="mt-4 text-lg text-blue-100">
            Quick, practical tools to help you run your business — no sign-up, no download.
          </p>
        </div>
      </section>

      {/* ── Calculators ── */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid gap-8 lg:grid-cols-2">
            <InvoiceTotalCalculator />
            <HourlyRateCalculator />
          </div>
          <div className="mt-8 flex justify-center">
            <div className="w-full max-w-xl">
              <BreakEvenCalculator />
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <p className="text-gray-600">
              Ready to level up?{" "}
              <a
                href="/#templates"
                className="font-semibold text-[#1e3a5f] underline hover:text-[#2a5588]"
              >
                Check out our full dashboards →
              </a>
            </p>
          </div>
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
