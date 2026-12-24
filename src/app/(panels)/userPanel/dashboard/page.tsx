import { getUserInfo } from "@/services/user/user.service";
import { redirect } from "next/navigation";
import Activities from "@/components/templates/user-panel/dashboard/Activities";
import Progress from "@/components/templates/user-panel/dashboard/Progress";
import Profile from "@/components/templates/user-panel/dashboard/Profile";
import Notifications from "@/components/templates/user-panel/dashboard/Notifications";
import MonthlyProgress from "@/components/templates/user-panel/dashboard/MonthlyProgress";
import KeepLearning from "@/components/templates/user-panel/dashboard/KeepLearning";
import Welcome from "@/components/templates/user-panel/dashboard/Welcome";

export default async function Dashboard() {
  const user = await getUserInfo();
  if (!user) {
    redirect("/403");
  }

  return (
    <section className="container px-10 py-5">
      {/* welcome */}
      <Welcome username={user.username} />

      <div className="grid grid-cols-[2fr_1fr] gap-5">
        <div className="flex flex-col gap-5">
          <Activities />
          <div className="card-solid p-5">
            <Progress />

            <div className="flex gap-5">
              <MonthlyProgress />
              <KeepLearning />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <Profile user={user} />
          <Notifications />
        </div>
      </div>
    </section>
  );
}
