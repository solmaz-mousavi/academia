"use client";
import Input from "@/components/modules/form/input";
import SubmitButton from "@/components/modules/form/submitButton";
import { signin } from "@/formActions/signin";
import Form from "next/form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { toast } from "react-toastify";

const initialState = {
  message: "",
  error: undefined,
  fields: { phone: "", password: "", form: "" },
};

export default function SigninForm() {
  const route = useRouter();
  const [state, formAction, isPending] = useActionState(signin, initialState);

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

        <SubmitButton title="Login" isPending={isPending} />
        {state.error?.form && (
          <p className="text-red-600 text-sm font-light">{state.error.form}</p>
        )}
      </Form>
      <Link href="/signup">
        <p className="text-turquoise mt-10 text-center">
          {"Do'nt have a user? Register here."}
        </p>
      </Link>
    </div>
  );
}
