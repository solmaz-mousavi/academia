"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { FaPaperPlane } from "react-icons/fa6";
import { z } from "zod";
import { subscribeSchema } from "@/schemas/user/subscribe.schema";
import axios from "axios";
import { useRouter } from "next/navigation";
import Input from "@/components/modules/form/input";

type SubscribeFormData = z.infer<typeof subscribeSchema>;

export default function SubscribeForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SubscribeFormData>({
    resolver: zodResolver(subscribeSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (data: SubscribeFormData) => {
    try {
      await axios.post("/api/user/subscribe", {
        ...data,
      });
      reset();
      toast.success("You have subscribed successfully.");
      router.refresh();
    } catch (error) {
      if (!axios.isAxiosError(error)) {
        toast.error("Something went wrong. Please try again.");
        return;
      }

      const result = error.response?.data;

      if (result?.errors?.email?.[0]) {
        setError("email", {
          type: "server",
          message: result.errors.email[0],
        });
        return;
      }

      toast.error(result?.message || "Subscribe failed. Please try again.");
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex border-b-2 border-b-background/50 px-1 pt-5">
          <Input
            {...register("email")}
            name="email"
            type="text"
            placeholder="Enter Email Address"
            className="w-60 bg-transparent outline-0 border-0 text-background!"
          />
          <button type="submit" disabled={isSubmitting} className="cursor-pointer">
            <FaPaperPlane />
          </button>
        </div>
      </form>

      {errors.email && (
        <p className="text-amber-200 text-sm font-light">
          {errors.email.message}
        </p>
      )}
    </div>
  );
}
