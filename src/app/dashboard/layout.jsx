import Sidebar from "@/components/Sidebar";

export default function DashboardLayout({
  children,
}) {
  return (
    <div className="nexora-ambient min-h-screen text-white md:flex">
      <Sidebar />

      <main className="min-w-0 flex-1 p-4 md:p-8">
        {children}
      </main>
    </div>
  );
}