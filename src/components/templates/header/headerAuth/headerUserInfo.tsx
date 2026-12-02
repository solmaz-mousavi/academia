import UserSmThumb from "@/components/modules/user/userSmThumb";
import Logout from "./logout";

export default function HeaderUserInfo({
  image,
  username,
}: {
  username: string;
  image?: string;
}) {
  return (
    <div className="flex items-center">
      <UserSmThumb username={username} image={image} route="/userpanel" />
      <Logout />
    </div>
  );
}
