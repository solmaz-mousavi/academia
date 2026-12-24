"use client";
import { Input, Textarea, Button } from "@/components/modules/form-fields";
import { UploadField } from "@/components/modules/upload";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { SmTitle } from "@/components/modules/titles";
import {
  AddTicketInput,
  AddTicketOutput,
  addTicketSchema,
} from "@/schemas/user/ticket.schema";
import Select from "@/components/modules/form-fields/Select";
import { categoryOptions, priorityOptions } from "@/data/tickets";
import { useState } from "react";
import { UploadResult } from "@/types";

export default function AddTicketForm() {
  const router = useRouter();
  const [uploadIndex, setUploadIndex] = useState(0);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<AddTicketInput, undefined, AddTicketOutput>({
    resolver: zodResolver(addTicketSchema),
    defaultValues: {
      subject: "",
      category: "GENERAL",
      priority: "NORMAL",
      message: "",
      attachments: [],
    },
  });

  const attachments = watch("attachments");
  const addAttachment = (value: UploadResult | null) => {
    if (!value) return;

    if (attachments?.length && attachments?.length >= 5) {
      toast.error("You can upload up to 5 files.");
      return;
    }

    setValue(
      "attachments",
      [
        ...(watch("attachments") ?? []),
        {
          url: value.secure_url,
          publicID: value.public_id,
          resourceType: value.resource_type,
          name: value.original_filename,
        },
      ],
      { shouldDirty: true, shouldValidate: true },
    );

    setUploadIndex((prev) => prev + 1);
  };

  const removeAttachment = (index: number) => {
    setValue(
      "attachments",
      attachments?.filter((_, i) => i !== index),
      { shouldDirty: true, shouldValidate: true },
    );
  };

  const onSubmit = async (data: AddTicketInput) => {
    try {
      await axios.post("/api/user/ticket", data);

      toast.success("Your ticket sent successfully.");
      router.push("/userpanel/tickets");
      router.refresh();
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const result = error.response?.data;

        if (result?.errors) {
          Object.entries(result.errors).forEach(([field, messages]) => {
            const message = (messages as string[])?.[0];

            if (message) {
              setError(field as keyof AddTicketInput, {
                type: "server",
                message,
              });
            }
          });
        } else {
          toast.error(result?.message || "Ticket failed. Please try again.");
        }
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="relative flex flex-wrap">
      <div className="w-full px-5">
        <div className="flex flex-wrap gap-5 items-end">

        <Input
          {...register("subject")}
          name="subject"
          error={errors.subject?.message}
          placeholder="Subject"
          />
        <Select
          {...register("category")}
          name="category"
          error={errors.category?.message}
          placeholder="Category"
          optioins={categoryOptions}
          />
        <Select
          {...register("priority")}
          name="priority"
          error={errors.priority?.message}
          placeholder="Priority"
          optioins={priorityOptions}
          />
          </div>
        <Textarea
          {...register("message")}
          name="message"
          error={errors.message?.message}
          placeholder="Message"
          className={{ root: "w-full" }}
        />

        <div className="flex flex-col gap-2">
          <label className="font-semibold text-primary">
            Attachments ({attachments?.length || 0}/5)
          </label>

          {attachments?.map((file, index) => (
            <div
              key={`${file.publicID}-${index}`}
              className="flex items-center justify-between rounded-lg bg-background p-3"
            >
              <span className="truncate text-sm">{file.name}</span>

              <button
                type="button"
                onClick={() => removeAttachment(index)}
                className="text-error"
              >
                Remove
              </button>
            </div>
          ))}

          {(!attachments?.length ||
            (attachments?.length && attachments?.length < 5)) && (
              <UploadField
                key={uploadIndex}
                folder="academia/tickets/attachments"
                resourceType="raw"
                value={null}
                onChange={addAttachment}
              />
            )}

          {errors.attachments?.message && (
            <p className="text-sm text-error">{errors.attachments.message}</p>
          )}
        </div>
      </div>

      <div className="w-full flex justify-end">
        <Button type="submit" disable={isSubmitting} className="mx-5">
          Add Ticket
        </Button>
      </div>
    </form>
  );
}
