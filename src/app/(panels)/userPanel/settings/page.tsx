import SmTitle from "@/components/modules/titles/SmTitle";
import ChangePasswordForm from "@/components/templates/forms/ChangePasswordForm";
import LogoutAll from "@/components/templates/userpanel/profile/LogoutAll";

export default function Settings() {
  return (
    <div className="p-10">
      <SmTitle title="Cahnge Password:" />
      <ChangePasswordForm />
      <LogoutAll />
    </div>
  );
}
