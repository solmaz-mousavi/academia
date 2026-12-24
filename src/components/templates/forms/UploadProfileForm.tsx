"use client";
import { Button } from "@/components/modules/form-fields";
import { UploadField } from "@/components/modules/upload";
import { UploadValue } from "@/types";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useState } from "react";
import {
  UploadProfileInput,
  uploadProfileSchema,
} from "@/schemas/user/updateProfile.schema";
import { UpdateProfileFormProps } from "../../../types/form/formProps.type";

export default function UploadProfileForm({
  defaultValue,
  userID,
  setEditModal,
}: UpdateProfileFormProps & {
  setEditModal: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const router = useRouter();

  const {
    handleSubmit,
    setValue,
    watch,
    setError,
    formState: { isSubmitting },
  } = useForm<UploadProfileInput>({
    resolver: zodResolver(uploadProfileSchema),
    defaultValues: {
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

  const onSubmit = async (data: UploadProfileInput) => {
    try {
      await axios.patch("/api/user/profile/image", data);

      toast.success("Your profile updated successfully.");
      setEditModal(false);
      router.refresh();
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const result = error.response?.data;

        if (result?.errors) {
          Object.entries(result.errors).forEach(([field, messages]) => {
            const message = (messages as string[])?.[0];

            if (message) {
              setError(field as keyof UploadProfileInput, {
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
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex-center flex-col p-5 gap-5"
    >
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
        className="rounded-full! h-40 w-40"
      />

      <Button
        type="submit"
        disable={isSubmitting}
        className="w-full rounded-md btn-primary px-6 py-2 disabled:opacity-50"
      >
        save
      </Button>
    </form>
  );
}
