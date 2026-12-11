"use client";
import Input from "@/components/modules/form/input";
import { signinSchema } from "@/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import Button from "@/components/modules/form/button";
import axios from "axios";

type SigninFormData = z.infer<typeof signinSchema>;

export default function SigninForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SigninFormData>({
    resolver: zodResolver(signinSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = async (data: SigninFormData) => {
    try {
      await axios.post("/api/user/auth/signin", data, {
        withCredentials: true,
      });
      router.push("/");
      router.refresh();
      toast.success("You have logged in successfully.");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const result = error.response?.data;

        if (result?.errors) {
          Object.entries(result.errors).forEach(([field, messages]) => {
            if (
              (field === "username" || field === "password") &&
              Array.isArray(messages) &&
              messages.length
            ) {
              setError(field, {
                type: "server",
                message: messages[0] as string,
              });
            }
          });
        } else {
          toast.error(result?.message || "Login failed. Please try again.");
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
          {...register("password")}
          name="password"
          type="password"
          error={errors.password?.message}
          placeholder="Password"
        />
        <Button type="submit" disable={isSubmitting}>
          Login
        </Button>

        {/* {errors.root?.serverError && (
          <p className="text-red-600 text-sm font-light">
            {errors.root.serverError.message}
          </p>
        )} */}
      </form>

      <Link href="/signup">
        <p className="text-primary mt-10 text-center">
          Don&apos;t have a user? Register here.
        </p>
      </Link>
    </div>
  );
}
