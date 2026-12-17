import HeaderUserSmThumb from "@/components/modules/user/HeaderUserSmThumb";
import Logout from "./Logout";
import { HeaderUserInfoProps } from "@/types/components/header.type";

export default function HeaderUserInfo({
  image,
  username,
}: HeaderUserInfoProps) {
  return (
    <div className="flex items-center gap-2">
      <HeaderUserSmThumb username={username} image={image} route="/userpanel" />
      <Logout />
    </div>
  );
}
