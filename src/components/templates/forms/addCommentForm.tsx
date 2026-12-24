"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { Button, Textarea } from "@/components/modules/form-fields";
import axios from "axios";
import { addCommentSchema } from "@/schemas";
import { AddDocumentProps } from "../../../types/form/formProps.type";
import { BsFillSendFill } from "react-icons/bs";

type CommentFormData = z.infer<typeof addCommentSchema>;

export default function AddCommentForm({
  documentName,
  documentID,
}: AddDocumentProps) {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CommentFormData>({
    resolver: zodResolver(addCommentSchema),
    defaultValues: {
      message: "",
    },
  });

  const onSubmit = async (data: CommentFormData) => {
    try {
      await axios.post("/api/activity/comment", {
        ...data,
        documentName,
        documentID,
      });

      reset();
      toast.success("Your comment sent successfully.");

      router.refresh();
    } catch (error) {
      if (!axios.isAxiosError(error)) {
        toast.error("Something went wrong. Please try again.");
        return;
      }

      const result = error.response?.data;

      if (result?.errors?.message?.[0]) {
        setError("message", {
          type: "server",
          message: result.errors.message[0],
        });
        return;
      }

      toast.error(result?.message || "Comment failed. Please try again.");
    }
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit(onSubmit)} className="flex items-center gap-5 border-2 border-gray/30 shadow-sm rounded-l-md rounded-r-full">
        <Textarea
          {...register("message")}
          error={errors.message?.message}
          placeholder="Message"
  className={{root:"flex-1",input: "w-full bg-transparent border-none h-14"}}
        />

      <button
        type="submit"
        disabled={isSubmitting}
        className="size-14 aspect-square rounded-full cursor-pointer flex-center bg-primary/10 text-primary shrink-0"
      ><BsFillSendFill className="size-6"/></button>

      </form>
    </div>
  );
}
