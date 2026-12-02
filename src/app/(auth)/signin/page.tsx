import SigninForm from "@/components/templates/forms/signinForm";

export default function Signin() {
  return (
    <div className="flex flex-col justify-center items-center bg-[url(/images/home/bg_1.jpg)] bg-top-right  bg-cover bg-fixed h-screen">
      <div data-aos="fade" data-aos-easing="ease" data-aos-duration="1000">
        <SigninForm />

      </div>
    </div>
  );
}
