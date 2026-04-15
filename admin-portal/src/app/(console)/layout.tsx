import { ConsoleSidebar } from "@/components/layout/ConsoleSidebar";
import { MobileNav } from "@/components/layout/MobileNav";

export default function ConsoleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <ConsoleSidebar />
      <div className="lg:pl-64">
        <MobileNav />
        <main>{children}</main>
      </div>
    </div>
  );
}
