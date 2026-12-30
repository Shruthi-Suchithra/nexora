import Link from "next/link";
import { notFound } from "next/navigation";

const pages = {
  products: "Products",
  clients: "Clients",
  sales: "Sales",
  orders: "Orders",
  settings: "Settings",
  messages: "Messages",
  notifications: "Notifications",
  help: "Help",
};

export function generateStaticParams() {
  return Object.keys(pages).map((section) => ({ section }));
}

export default async function SectionPage({
  params,
}) {
  const { section } = await params;
  const title = pages[section];

  if (!title) notFound();

  return (
    <div className="animate-fade-up space-y-6">
      <div>
        <h1 className="text-3xl font-bold">{title}</h1>
        <p className="mt-2 text-gray-400">
          Nexora {title} Management Nexora
        </p>
      </div>

      <div className="nexora-panel rounded-2xl p-8">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-600/20 text-3xl text-violet-400">
          ◈
        </div>

        <h2 className="text-2xl font-semibold">
          {title} Overview
        </h2>

        <p className="mt-3 text-gray-400">
          Welcome to the {title.toLowerCase()} section of Nexora.
          This page is ready for additional features.
        </p>

        <Link
          href="/dashboard"
          className="mt-6 inline-block rounded-xl bg-violet-600 px-6 py-3 font-medium transition-all duration-300 hover:scale-105 hover:bg-violet-500"
        >
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  );
}