"use client";
import Input from "@/components/modules/form/input";
import Textarea from "@/components/modules/form/textarea";
import UploadField from "@/components/modules/upload/UploadField";
import Button from "@/components/modules/form/button";
import { UploadValue } from "@/types/shared/upload.type";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useState } from "react";
import { UpdateProfileInput, updateProfileSchema } from "@/schemas/user/updateProfile.schema";

type Props = {
  defaultValue: {
    username: string;
    email?: string;
    phone?: string;
    bio?: string;
    education?: string;
    image?: string;
    imagePublicID?: string;
  };
  userID: string;
};

export default function UpdateProfileForm({ defaultValue, userID }: Props) {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<UpdateProfileInput>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      username: defaultValue.username,
      email: defaultValue.email,
      phone: defaultValue.phone,
      bio: defaultValue.bio,
      education: defaultValue.education,
      image: null,
    },
  });

  const image = watch("image");
  const [imageChanged, setImageChanged] = useState(false);

  const currentImage: UploadValue | null = imageChanged
    ? (image ?? null)
    : defaultValue.image
      ? {
          secure_url: defaultValue.image,
          public_id: defaultValue.imagePublicID || "",
          resource_type: "image",
        }
      : null;

  const onSubmit = async (data: UpdateProfileInput) => {
    try {
      await axios.patch("/api/user/profile", data);

      toast.success("Your profile updated successfully.");
      router.push("/userpanel");
      router.refresh();
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const result = error.response?.data;

        if (result?.errors) {
          Object.entries(result.errors).forEach(([field, messages]) => {
            const message = (messages as string[])?.[0];

            if (message) {
              setError(field as keyof UpdateProfileInput, {
                type: "server",
                message,
              });
            }
          });
        } else {
          toast.error(result?.message || "Edit failed. Please try again.");
        }
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <div className="mx-auto w-full rounded-sm bg-background p-10 shadow">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-wrap">
        <div className="w-full md:w-1/2 px-5">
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
            placeholder="Email"
          />

          <Input
            {...register("phone")}
            name="phone"
            error={errors.phone?.message}
            placeholder="Phone"
          />

          <div className="flex flex-col gap-2">
            <label className="font-medium">Profile Image</label>

            <UploadField
              folder={`academia/users/profiles/${userID}`}
              resourceType="image"
              value={currentImage}
              onChange={(value) => {
                setImageChanged(true);
                setValue(
                  "image",
                  value ? { ...value, resource_type: "image" } : null,
                  { shouldDirty: true, shouldValidate: true },
                );
              }}
              className="rounded-full!"
            />
          </div>
        </div>

        <div className="w-full md:w-1/2 px-5">
          <Textarea
            {...register("bio")}
            name="bio"
            error={errors.bio?.message}
            placeholder="Bio"
          />

          <Textarea
            {...register("education")}
            name="education"
            error={errors.education?.message}
            placeholder="Education"
          />
        <div className="w-full flex justify-end">
          <Button
            type="submit"
            disable={isSubmitting}
            className="w-fit! px-6 mx-5"
          >
            Update Profile
          </Button>
        </div>
        </div>

      </form>
    </div>
  );
}
