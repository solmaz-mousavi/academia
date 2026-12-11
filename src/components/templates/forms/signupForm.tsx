"use client";
import Input from "@/components/modules/form/input";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { signupSchema } from "@/schemas";
import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Button from "@/components/modules/form/button";
import axios from "axios";

type SignupFormData = z.infer<typeof signupSchema>;

export default function SignupForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      username: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: SignupFormData) => {
    try {
      await axios.post("/api/user/auth/signup", data);

      router.push("/");
      router.refresh();
      toast.success("You have registered successfully.");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const result = error.response?.data;

        if (result?.errors) {
          const fields = [
            "username",
            "email",
            "phone",
            "password",
            "confirmPassword",
          ] as const;

          fields.forEach((field) => {
            const message = result.errors[field]?.[0];

            if (message) {
              setError(field, {
                type: "server",
                message,
              });
            }
          });
        } else {
          toast.error(result?.message || "Register failed. Please try again.");
        }
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <div className="w-full mx-auto pt-15 pb-2 px-10 bg-background rounded-sm shadow">
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          {...register("username")}
          name="username"
          error={errors.username?.message}
          placeholder="Username"
        />
        <Input
          {...register("email")}
          name="email"
          error={errors.email?.message}
          placeholder="email"
        />
        <Input
          {...register("phone")}
          name="phone"
          error={errors.phone?.message}
          placeholder="phone"
        />
        <Input
          {...register("password")}
          name="password"
          type="password"
          error={errors.password?.message}
          placeholder="Password"
        />
        <Input
          {...register("confirmPassword")}
          name="confirmPassword"
          type="password"
          error={errors.confirmPassword?.message}
          placeholder="confirmPassword"
        />

        <Button type="submit" disable={isSubmitting}>
          Register
        </Button>

        {/* {errors.root?.serverError && (
          <p className="text-red-600 text-sm font-light">
            {errors.root.serverError.message}
          </p>
        )} */}
      </form>
      <Link href="/signin">
        <p className="text-primary mt-10 text-center">
          {"Allready have a user? Login here."}
        </p>
      </Link>
    </div>
  );
}
