import { Info } from "@/components/modules/info";
import { UserType } from "@/types";
import Image from "next/image";
import Link from "next/link";
import { FaUser } from "react-icons/fa6";
import { LuCamera } from "react-icons/lu";

export default function Profile({ user }: { user: UserType }) {
  const { image, username, role, education, bio, createdAt } = user;

  return (
    <div className="card-solid p-5 flex-center flex-col items-center relative flex-1">
      
      <div className="flex items-center gap-5">
        <div className="relative">
          <div
            className={`relative shrink-0 flex-center rounded-full h-25 w-25 border overflow-hidden bg-foreground/20 border-foreground text-foreground/70 shadow-lg`}
          >
            {image ? (
              <Image
                src={image}
                alt={username}
                width={100}
                height={100}
                sizes="100px"
                className="object-cover"
              />
            ) : (
              <FaUser className="w-25 h-25 text-foreground/40" />
            )}
          </div>
          <Link href="/userpanel/profile">
            <LuCamera className="text-white bg-primary size-8 p-1.5 rounded-full absolute bottom-0 right-0 z-5" />
          </Link>
        </div>
        <div className="flex-1">
          <Info
            infoType="user"
            value={role}
            className="*:text-xs *:text-primary bg-primary/20 rounded-full px-3 py-0.5 w-fit"
          />
          {education && (
            <Info
              infoType="education"
              value={`education: ${education || ""}`}
              className="*:text-base"
            />
          )}

          <Info
            infoType="date"
            value={`member since: ${createdAt.toDateString() || ""}`}
            className="*:text-base"
          />

          {bio && (
            <Info
              infoType="bio"
              value={`bio: ${bio || ""}`}
              className="*:text-base"
            />
          )}
        </div>
      </div>

      <Link href="/userpanel/profile" className=" btn-primary px-6 py-2 my-5">
        Edit Your Profile
      </Link>
    </div>
  );
}
