import HeaderUserSmThumb from "@/components/modules/user/headerUserSmThumb";
import Logout from "./logout";

export default function HeaderUserInfo({
  image,
  username,
}: {
  username: string;
  image?: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <HeaderUserSmThumb username={username} image={image} route="/userpanel" />
      <Logout />
    </div>
  );
}
