import EditProfileForm from "@/components/templates/forms/updateProfileForm";
import { getUserInfo } from "@/services/user/user.service";
import { redirect } from "next/navigation";

export default async function Profile() {
  const user = await getUserInfo();
  if (!user) {
    redirect("/403");
  }
  return (
    <div
      data-aos="fade"
      data-aos-easing="ease"
      data-aos-duration="700"
      className="p-10"
    >
      <EditProfileForm defaultValue={user} userID={user._id.toString()} />
    </div>
  );
}
