"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import Button from "@/components/modules/form/button";
import axios from "axios";
import Textarea from "@/components/modules/form/textarea";
import { DocumentName } from "@/types";
import { addCommentSchema } from "@/schemas/comment.schema";

type CommentFormData = z.infer<typeof addCommentSchema>;

export default function AddCommentForm({
  documentName,
  documentID,
}: {
  documentName: DocumentName;
  documentID: string;
}) {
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
      await axios.post("/api/comment", {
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
    <div className="w-full py-4 bg-pureBackground rounded-sm shadow">
      <form   onSubmit={handleSubmit(onSubmit)}>
        <Textarea
          {...register("message")}
          error={errors.message?.message}
          placeholder="Message"
        />

        <Button type="submit" disable={isSubmitting}>
          Post
        </Button>
      </form>
    </div>
  );
}

