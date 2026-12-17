import Curve from "@/components/modules/charts/Curve1";
import UpdateProfileForm from "@/components/templates/forms/UpdateProfileForm";
import { getUserInfo } from "@/services/user/user.service";
import { redirect } from "next/navigation";
import Image from "next/image";
import { FaUser } from "react-icons/fa6";
import { SmTitle } from "@/components/modules/titles";
import {
  LuCalendar,
  LuCamera,
  LuGraduationCap,
  LuMail,
  LuPhone,
} from "react-icons/lu";
import Link from "next/link";

export default async function Profile() {
  const user = await getUserInfo();
  if (!user) {
    redirect("/403");
  }
  return (
    <div className="w-full ">
      <div className="w-full relative h-40 bg-primary/40 overflow-hidden">
        <Curve className="absolute right-0 top-0 bottom-0 w-200 h-40" />
        <Curve className="absolute left-0 top-0 bottom-0 w-200 h-40 rotate-180" />
        <div className="size-80 bg-primary/20 rounded-full absolute top-0 -right-20" />
        <div className="size-100 bg-primary/20 rounded-full absolute -top-10 -right-20" />
        <div className="size-130 bg-primary/20 rounded-full absolute bottom-0 -left-30" />
        <div className="size-170 bg-primary/20 rounded-full absolute -bottom-20 -left-50" />
      </div>

      <div className="w-full h-30 px-10 flex items-center justify-between">
        <div className="w-full flex items-center gap-5">
          <div
            className={`relative bg-background shrink-0 flex-center rounded-full h-40 w-40 border-4 overflow-hidden border-white text-background/70 shadow-lg -top-15`}
          >
            {user.image ? (
              <Image
                src={user.image}
                alt={user.username}
                width={160}
                height={160}
                sizes="160px"
                className="object-cover"
              />
            ) : (
              <FaUser className="w-40 h-40 text-foreground/40" />
            )}
          </div>
          <Link href="/userpanel/profile">
            <LuCamera className="text-white bg-primary size-8 p-1.5 rounded-full absolute bottom-0 right-0 z-5" />
          </Link>
          <div>
            <SmTitle title={user.username} />
            <p className="text-base font-semibold text-foreground/60">
              {user.role}
            </p>
            <p className="text-base text-foreground/60 flex gap-2 items-center">
              <LuGraduationCap
                className="font-semibold text-primary size-5"
                strokeWidth={3}
              />{" "}
              {user.education}
            </p>
          </div>
        </div>

        <button className="btn-light shrink-0 px-6 py-2">edit profile</button>
      </div>

      <div className="w-full p-5 grid grid-cols-2 gap-5">
        <div className="card-solid p-5 flex flex-col justify-center">
          <div className="flex items-center gap-2 text-foreground/60">
            <LuMail className="size-6" /> Email:
            <p>{user.email}</p>
          </div>

          <div className="flex items-center gap-2 text-foreground/60">
            <LuPhone /> Phone:
            <p>{user.phone}</p>
          </div>

          <div className="flex items-center gap-2 text-foreground/60">
            <LuCalendar /> Member since:
            <p>{user.createdAt.toDateString()}</p>
          </div>
        </div>
        <div className="card-solid p-5">
          <SmTitle title="About me:" />
          <p className="description">{user.bio}</p>
        </div>
      </div>

      <UpdateProfileForm defaultValue={user} userID={user._id.toString()} />
    </div>
  );
}
