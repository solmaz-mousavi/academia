import { PanelTitle } from "@/components/modules/titles";
import ActivitiesTabs from "@/components/templates/header/navbar/ActivitiesTabs";
import { getUserInfo } from "@/services/user/user.service";
import { redirect } from "next/navigation";

export default async function ActivitiesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
      const user = await getUserInfo();
  if (!user) {
    redirect("/403");
  }

  return (
    <div className="h-[calc(100%-152px)] px-2">
      <PanelTitle
        title="My Activities"
        description="Manage your activities here."
      />
      <div className="card-blur h-full pb-5 after:rounded-b-none">
        <ActivitiesTabs />
        <div className="px-4 py-2">{children}</div>
      </div>
    </div>
  );
}
