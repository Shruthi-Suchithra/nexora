// "use client";
 
import { useState } from "react";
 
const stats = [
  { title: "Total Revenue", value: "$128,430", change: "+12.5%", icon: "$" },
  { title: "Total Orders", value: "8,549", change: "+8.2%", icon: "▤" },
  { title: "Total Clients", value: "7,670", change: "+15.3%", icon: "♙" },
  { title: "Total Profit", value: "$42,890", change: "+6.8%", icon: "↗" },
];
 
const categories = [
  { name: "Smartphones", value: 29, color: "#8b5cf6" },
  { name: "Laptops", value: 25, color: "#38bdf8" },
  { name: "Furniture", value: 18, color: "#fbbf24" },
  { name: "Beauty", value: 15, color: "#10b981" },
  { name: "Gaming", value: 13, color: "#fb7185" },
];
 
const orders = [
  { name: "Delivered", value: 46, color: "#22c55e" },
  { name: "Pending", value: 24, color: "#fbbf24" },
  { name: "Processing", value: 18, color: "#38bdf8" },
  { name: "Cancelled", value: 12, color: "#f43f5e" },
];
 
const products = [
  { name: "Phone", retention: 52, revenue: 31, profit: 28 },
  { name: "Laptop", retention: 43, revenue: 27, profit: 34 },
  { name: "Tablet", retention: 31, revenue: 69, profit: 41 },
  { name: "Mouse", retention: 26, revenue: 42, profit: 29 },
  { name: "Shoes", retention: 22, revenue: 90, profit: 30 },
];
 
function ChartCard({
  id,
  title,
  children,
}) {
  return (
    <section id={id} className="nexora-panel min-w-0 scroll-mt-6 animate-fade-up rounded-2xl p-5">
      <h2 className="mb-6 text-lg font-semibold">{title}</h2>
      {children}
    </section>
  );
}
 
function Legend({
  items,
}) {
  return (
    <div className="mt-5 flex flex-wrap justify-center gap-3">
      {items.map((item) => (
        <div key={item.name} className="flex items-center gap-2 text-xs text-gray-400">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: item.color }}
          />
          {item.name}
        </div>
      ))}
    </div>
  );
}
 
function PieChart({
  data,
  doughnut = false,
}) {
  const gradient = data.map((item, index) => {
    const start = data
      .slice(0, index)
      .reduce((total, previousItem) => total + previousItem.value, 0);
    const end = start + item.value;
    return `${item.color} ${start}% ${end}%`;
  }).join(", ");
 
  return (
    <div>
      <div
        role="img"
        aria-label={data.map((d) => `${d.name}: ${d.value}%`).join(", ")}
        className="relative mx-auto h-52 w-52 animate-fade-in rounded-full border-4 border-[#1b1b26] transition-transform duration-500 hover:rotate-12"
        style={{
          background: `conic-gradient(${gradient})`,
        }}
      >
        {doughnut && (
          <div className="absolute inset-12 flex items-center justify-center rounded-full bg-[#1b1b26]">
            <span className="text-center text-sm font-bold text-white">
              Orders
              <br />
              <span className="text-xs font-normal text-gray-400">100%</span>
            </span>
          </div>
        )}
      </div>
 
      <Legend items={data} />
    </div>
  );
}
 
function SalesChart() {
  const values = [42, 38, 51, 47, 55, 72, 63, 30, 68, 75, 81, 92];
 
  const points = values.map((value, index) => {
    const x = 40 + index * 47;
    const y = 220 - value * 2;
    return `${x},${y}`;
  }).join(" ");
 
  return (
    <div className="w-full overflow-hidden">
      <svg
        viewBox="0 0 600 260"
        className="h-64 w-full"
        role="img"
        aria-label="Sales trend from January to December, increasing overall"
      >
        {[40, 80, 120, 160, 200].map((y) => (
          <line
            key={y}
            x1="35"
            y1={y}
            x2="580"
            y2={y}
            stroke="#343442"
            strokeDasharray="4 5"
          />
        ))}
 
        <polyline
          points={points}
          fill="none"
          stroke="#a855f7"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="1000"
          className="animate-draw"
        />
 
        {values.map((value, index) => (
          <circle
            key={index}
            cx={40 + index * 47}
            cy={220 - value * 2}
            r="4"
            fill="#c084fc"
          >
            <title>{`Month ${index + 1}: ${value * 100} sales`}</title>
          </circle>
        ))}
 
        {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map(
          (month, index) => (
            <text
              key={month}
              x={40 + index * 47}
              y="250"
              textAnchor="middle"
              fill="#9ca3af"
              fontSize="11"
            >
              {month}
            </text>
          )
        )}
      </svg>
    </div>
  );
}
 
function ProductChart() {
  return (
    <div>
      <div className="flex h-56 items-end justify-around gap-3 border-b border-white/10 px-2">
        {products.map((product) => (
          <div key={product.name} className="flex h-full flex-1 flex-col justify-end">
            <div className="flex h-48 items-end justify-center gap-1">
              {[
                { value: product.retention, color: "bg-orange-400" },
                { value: product.revenue, color: "bg-sky-400" },
                { value: product.profit, color: "bg-green-400" },
              ].map((bar, index) => (
                <div
                  key={index}
                  title={`${product.name}: ${bar.value}`}
                  className={`w-4 origin-bottom animate-grow rounded-t ${bar.color} transition-all duration-300 hover:brightness-125 sm:w-6`}
                  style={{ height: `${bar.value}%` }}
                />
              ))}
            </div>
            <p className="mt-3 truncate text-center text-[10px] text-gray-400 sm:text-xs">
              {product.name}
            </p>
          </div>
        ))}
      </div>
 
      <Legend
        items={[
          { name: "Retention", color: "#fb923c" },
          { name: "Revenue", color: "#38bdf8" },
          { name: "Profit", color: "#4ade80" },
        ]}
      />
    </div>
  );
}
 
export default function Dashboard() {
  const [search, setSearch] = useState("");
 
  return (
    <div className="space-y-8">
 
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="animate-fade-up">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="mt-1 text-gray-400">
            Welcome back to Nexora 👋
          </p>
        </div>
 
        <div className="flex items-center gap-3">
          <input
            type="search"
            placeholder="Search dashboard..."
            aria-label="Search dashboard"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="nexora-control w-40 rounded-xl px-4 py-3 text-sm outline-none transition focus:border-cyan-300 sm:w-56"
          />
 
          <a
            href="#order-status-distribution"
            aria-label="Notifications"
            className="nexora-control relative rounded-xl px-4 py-3 transition hover:border-fuchsia-400 hover:bg-violet-600/40"
          >
            ♧
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 animate-pulse" />
          </a>
 
          <div className="animate-float-glow flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 via-fuchsia-500 to-cyan-400 font-bold">
            NX
          </div>
        </div>
      </header>
 
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats
          .filter((item) =>
            item.title.toLowerCase().includes(search.toLowerCase())
          )
          .map((item, index) => (
            <div
              key={item.title}
              className="nexora-panel animate-fade-up rounded-2xl p-6"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-400">{item.title}</p>
                <span className="text-2xl text-violet-400">{item.icon}</span>
              </div>
 
              <h2 className="mt-5 text-3xl font-bold">{item.value}</h2>
 
              <p className="mt-3 text-sm text-green-400">
                {item.change} from last month
              </p>
            </div>
          ))}
      </div>
 
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <ChartCard id="sales-overview" title="Sales Overview">
          <SalesChart />
        </ChartCard>
 
        <ChartCard id="category-distribution" title="Category Distribution">
          <PieChart data={categories} />
        </ChartCard>
 
        <ChartCard id="order-status-distribution" title="Order Status Distribution">
          <PieChart data={orders} doughnut />
        </ChartCard>
 
        <ChartCard id="product-performance" title="Product Performance">
          <ProductChart />
        </ChartCard>
      </div>
 
      <div className="nexora-panel rounded-2xl p-6">
        <h2 className="mb-5 text-xl font-bold">Quick Navigation</h2>
 
        <div className="flex flex-wrap gap-3">
          {[
            { name: "Products", section: "product-performance" },
            { name: "Clients", section: "category-distribution" },
            { name: "Sales", section: "sales-overview" },
            { name: "Orders", section: "order-status-distribution" },
          ].map(({ name, section }) => (
            <a
              key={name}
              href={`#${section}`}
              className="rounded-xl bg-violet-600/20 px-5 py-3 text-sm text-violet-300 transition-all duration-300 hover:-translate-y-1 hover:bg-violet-600 hover:text-white"
            >
              {name} →
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
