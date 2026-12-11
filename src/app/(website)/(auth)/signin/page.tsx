import SigninForm from "@/components/templates/forms/signinForm";

export default function Signin() {
  return (
    <div className="student-background flex flex-col justify-center items-center bg-fixed h-screen">
      <div data-aos="fade" data-aos-easing="ease" data-aos-duration="700" className="w-100">
        <SigninForm />
      </div>
    </div>
  );
}
