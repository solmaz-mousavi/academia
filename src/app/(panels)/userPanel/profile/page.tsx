import { getUserInfo } from "@/services/user/user.service";
import { redirect } from "next/navigation";
import { SmTitle } from "@/components/modules/titles";
import { LuCalendar, LuGraduationCap, LuMail, LuPhone } from "react-icons/lu";
import ProfileImage from "@/components/templates/user-panel/profile/ProfileImage";
import EditProfile from "@/components/templates/user-panel/profile/EditProfile";
import ChangePassword from "@/components/templates/user-panel/profile/ChangePassword";
import { LogoutAll } from "@/components/templates/user-panel";
import CurveBackground from "@/components/modules/background/CurveBackground";

export default async function Profile() {
  const user = await getUserInfo();
  if (!user) {
    redirect("/403");
  }
  return (
    <div className="w-full ">
      <div className="w-full relative h-40 bg-primary/10 overflow-hidden">
        <CurveBackground />
      </div>
     
      <div className="container flex gap-5 pt-5 h-30">
        <ProfileImage user={user} />
        <div className="w-full flex items-start justify-between">
          <div>
            <SmTitle title={user.username} />
            <p className="text-base font-semibold text-foreground/60">
              {user.role}
            </p>
            <p className="text-base text-foreground/60 flex gap-2 items-center">
              <LuGraduationCap
                className="font-semibold text-primary size-5"
                strokeWidth={3}
              />
              {user.education}
            </p>
          </div>
          <EditProfile user={user} />
        </div>
      </div>

      <div className="container grid grid-cols-2 gap-5">
        <div className="card-solid p-5 flex flex-col justify-center">
          <div className="flex items-center gap-2 text-foreground/60 font-semibold">
            <LuMail className="size-10 p-2 rounded-lg bg-primary/10 text-primary mb-3" />{" "}
            Email:
            <p>{user.email}</p>
          </div>

          <div className="flex items-center gap-2 text-foreground/60 font-semibold">
            <LuPhone className="size-10 p-2 rounded-lg bg-primary/10 text-primary mb-3" />{" "}
            Phone:
            <p>{user.phone}</p>
          </div>

          <div className="flex items-center gap-2 text-foreground/60 font-semibold">
            <LuCalendar className="size-10 p-2 rounded-lg bg-primary/10 text-primary mb-3" />{" "}
            Member since:
            <p>{user.createdAt.toDateString()}</p>
          </div>
        </div>
        <div className="card-solid p-5">
          <SmTitle title="About me:" />
          <p className="description">{user.bio}</p>
        </div>
      </div>

      <div className="container flex flex-col gap-5">
        <ChangePassword />
        <LogoutAll />
      </div> 
    </div>
  );
}
