import Sidebar from "@/components/templates/sidebar/Sidebar";

export default function UserPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-background">
      <div className="shrink-0">
        <Sidebar />
      </div>

      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
