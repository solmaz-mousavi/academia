import { PanelTitle } from "@/components/modules/titles";
import ActivitiesTabs from "@/components/templates/header/navbar/ActivitiesTabs";
import Activities from "@/components/templates/userpanel/dashboard/Activities";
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
    <div className="container p-10 pt-5 h-screen flex flex-col">
      <PanelTitle
        title="My Activities"
        description="Manage your activities here."
      />
      <div className="flex gap-5 flex-1">
        <div className="flex flex-col flex-1">
          <Activities className="mb-5"/>

          <ActivitiesTabs />

          <div className="card-solid relative p-5 flex-1">
            {children}
          </div>
        </div>
        <div className="card-solid p-5 w-100 shrink-0">sdvdsvfdv</div>
      </div>
    </div>
  );
}
