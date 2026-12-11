import Sidebar from "@/components/modules/sidebar/Sidebar";


export default function UserPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex student-background bg-fixed min-h-screen">
      <Sidebar />

      <div className="min-w-0 flex-1">
        {children}
      </div>
    </div>
  );
}