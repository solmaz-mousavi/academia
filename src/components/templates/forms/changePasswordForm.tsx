"use client";
import { useState } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { LuEye, LuEyeOff } from "react-icons/lu";
import { Input, Button } from "@/components/modules/form-fields";
import {
  changePasswordSchema,
  ChangePasswordInput,
} from "@/schemas/user/changePassword.schema";
import { SmTitle } from "@/components/modules/titles";

export default function ChangePasswordForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordInput>({
    resolver: zodResolver(changePasswordSchema),
  });

  const onSubmit = async (data: ChangePasswordInput) => {
    try {
      await axios.patch("/api/user/auth/change-password", data);

      router.push("/");
      toast.success("Password changed successfully.");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const result = error.response?.data;

        if (result?.errors) {
          const fields = [
            "currentPassword",
            "newPassword",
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
          toast.error(result?.message || "Password change failed.");
        }
      } else {
        toast.error("Something went wrong.");
      }
    }
  };

  return (
    <div className="card-solid w-100 p-10">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <SmTitle title="Change Password" className="py-5 text-primary" />
        <Input
          {...register("currentPassword")}
          name="currentPassword"
          type="password"
          placeholder="Current Password"
          error={errors.currentPassword?.message}
        />

        <Input
          {...register("newPassword")}
          name="newPassword"
          type="password"
          placeholder="New Password"
          error={errors.newPassword?.message}
        />

        <Input
          {...register("confirmPassword")}
          name="confirmPassword"
          type="password"
          placeholder="Confirm New Password"
          error={errors.confirmPassword?.message}
        />

        <Button type="submit" disable={isSubmitting}>
          {isSubmitting ? "Updating..." : "Change Password"}
        </Button>
      </form>
    </div>
  );
}
