"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menu = [
  { name: "Dashboard", icon: "▦", href: "/dashboard" },
  { name: "Products", icon: "◈", href: "/dashboard/products" },
  { name: "Clients", icon: "♙", href: "/dashboard/clients" },
  { name: "Sales", icon: "↗", href: "/dashboard/sales" },
  { name: "Orders", icon: "▤", href: "/dashboard/orders" },
  { name: "Settings", icon: "⚙", href: "/dashboard/settings" },
  { name: "Messages", icon: "✉", href: "/dashboard/messages" },
  { name: "Notifications", icon: "♧", href: "/dashboard/notifications" },
  { name: "Help", icon: "ⓘ", href: "/dashboard/help" },
];

export default function Sidebar({
  activeSection,
  onNavigate,
  onLogout,
}) {
  const pathname = usePathname();
  const isInPageNavigation = typeof onNavigate === "function";

  return (
    <aside className="nexora-sidebar w-full shrink-0 border-b border-white/10 p-5 md:min-h-screen md:w-64 md:border-b-0 md:border-r">
      {isInPageNavigation ? (
        <button
          type="button"
          onClick={() => onNavigate("Dashboard")}
          className="mb-8 text-left text-3xl font-extrabold"
        >
          Nex<span className="bg-gradient-to-r from-cyan-300 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">ora</span>
        </button>
      ) : (
        <Link href="/dashboard" className="block">
          <h1 className="mb-8 text-3xl font-extrabold">
            Nex<span className="bg-gradient-to-r from-cyan-300 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">ora</span>
          </h1>
        </Link>
      )}

      <nav className="flex gap-2 overflow-x-auto md:flex-col">
        {menu.map((item) => {
          const isActive = isInPageNavigation
            ? activeSection === item.name
            : pathname === item.href;
          const className = `flex shrink-0 items-center gap-4 rounded-xl px-4 py-3 text-sm transition-all duration-300 hover:translate-x-1 ${
            isActive
              ? "bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 text-white shadow-lg shadow-violet-600/30"
              : "text-gray-400 hover:bg-white/10 hover:text-white"
          }`;

          return isInPageNavigation ? (
            <button
              key={item.name}
              type="button"
              aria-current={isActive ? "page" : undefined}
              onClick={() => onNavigate(item.name)}
              className={className}
            >
              <span className="text-xl">{item.icon}</span>
              {item.name}
            </button>
          ) : (
            <Link
              key={item.name}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={className}
            >
              <span className="text-xl">{item.icon}</span>
              {item.name}
            </Link>
          );
        })}
      </nav>

      {isInPageNavigation ? (
        <button
          type="button"
          onClick={onLogout}
          className="mt-8 flex items-center gap-3 rounded-xl px-4 py-3 text-red-400 transition hover:bg-red-500/10"
        >
          ↪ Logout
        </button>
      ) : (
        <Link
          href="/login"
          className="mt-8 flex items-center gap-3 rounded-xl px-4 py-3 text-red-400 transition hover:bg-red-500/10"
        >
          ↪ Logout
        </Link>
      )}
    </aside>
  );
}