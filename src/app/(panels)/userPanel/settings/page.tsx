import SmTitle from "@/components/modules/titles/smTitle";
import ChangePasswordForm from "@/components/templates/forms/changePasswordForm";
import LogoutAll from "@/components/templates/userpanel/logoutAll/LogoutAll";

export default function Settings() {
  return (
    <div className="p-10">
      <SmTitle title="Cahnge Password:" />
      <ChangePasswordForm />
      <LogoutAll />
    </div>
  );
}
