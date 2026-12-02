"use client";
import Input from "@/components/modules/form/input";
import SubmitButton from "@/components/modules/form/submitButton";
import Textarea from "@/components/modules/form/textarea";
import Uploader from "@/components/modules/form/uploader";
import { signup } from "@/formActions/signup";
import Form from "next/form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { toast } from "react-toastify";

const initialState = {
  message: "",
  error: undefined,
  fields: {
    username: "",
    phone: "",
    password: "",
    confirmPassword: "",
    education: "",
    bio: "",
    image: null,
  },
};

export default function SignupForm() {
  const route = useRouter();
  const [state, formAction, isPending] = useActionState(signup, initialState);

  useEffect(() => {
    if (state.message === "success") {
      toast.success("you have logged in successfully");
      route.push("/");
    }
  }, [state.message, route]);

  return (
    <div className="w-100 mx-auto pt-15 pb-2 px-10 bg-bg rounded-sm shadow">
      <Form action={formAction}>
        <Input
          name="username"
          type="text"
          defaultValue={state.fields.username?.toString()}
          error={state.error?.username}
          placeholder="User Name"
        />
        <Input
          name="phone"
          type="text"
          defaultValue={state.fields.phone?.toString()}
          error={state.error?.phone}
          placeholder="Phone"
        />
        <Input
          name="password"
          type="password"
          defaultValue={state.fields.password?.toString()}
          error={state.error?.password}
          placeholder="Password"
        />
        <Input
          name="confirmPassword"
          type="password"
          defaultValue={state.fields.confirmPassword?.toString()}
          error={state.error?.confirmPassword}
          placeholder="Re-enter Your Password"
        />
        <Input
          name="education"
          type="text"
          defaultValue={state.fields.education?.toString()}
          placeholder="Education"
        />
        <Textarea
          name="bio"
          defaultValue={state.fields.bio?.toString()}
          placeholder="Say something about yourself."
        />
        <Uploader name="image" fileType="image/*" placeholder="Upload Your Photo.." error={state.error?.image}/>

        <SubmitButton title="Register" isPending={isPending} />
        {state.error?.form && (
          <p className="text-red-600 text-sm font-light">{state.error.form}</p>
        )}
      </Form>
      <Link href="/signin">
        <p className="text-turquoise mt-10 text-center">
          {"Allready have a user? Login here."}
        </p>
      </Link>
    </div>
  );
}
