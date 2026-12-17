"use client";
import axios from "axios";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { toast } from "react-toastify";
import { addReactionSchema } from "@/schemas";
import { LuThumbsDown, LuThumbsUp } from "react-icons/lu";
import { useRouter } from "next/navigation";
import { AddReactionFormProps } from "../../../types/form/formProps.type";

type LikeFormData = z.infer<typeof addReactionSchema>;

export default function AddReactionForm({
  initialLike,
  likeCount,
  dislikeCount,
  documentName,
  documentID,
  likeClassName,
  dislikeClassName,
}: AddReactionFormProps) {
  const router = useRouter();
  const {
    control,
    handleSubmit,
    setError,
    setValue,
    formState: { isSubmitting },
  } = useForm<LikeFormData>({
    resolver: zodResolver(addReactionSchema),
    defaultValues: {
      reaction: initialLike,
    },
  });

  const reaction = useWatch({
    control,
    name: "reaction",
  });

  const onSubmit = async () => {
    try {
      await axios.post("/api/activity/reaction", {
        documentName,
        documentID,
        reaction,
      });

      toast.success("Your reaction saved successfully.");
      router.refresh();
    } catch (error) {
      if (!axios.isAxiosError(error)) {
        toast.error("Something went wrong. Please try again.");
        return;
      }

      const result = error.response?.data;

      if (result?.errors?.reaction?.[0]) {
        setError("reaction", {
          type: "server",
          message: result.errors.reaction[0],
        });
        return;
      }

      toast.error(result?.message || "Like/Dislike failed. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex items-center gap-4">
      <div className={`flex items-center gap-1 ${likeClassName}`}>
        <button
          type="submit"
          disabled={isSubmitting}
          onClick={() =>
            setValue("reaction", "LIKE", {
              shouldValidate: true,
              shouldDirty: true,
            })
          }
          aria-label="like"
        >
          {reaction === "LIKE" ? (
            <LuThumbsUp fill="currentColor" className="cursor-pointer" />
          ) : (
            <LuThumbsUp className="cursor-pointer" />
          )}
        </button>
        {likeCount && <span>{likeCount}</span>}
      </div>

      <div className={`flex items-center gap-1 ${dislikeClassName}`}>
        <button
          type="submit"
          disabled={isSubmitting}
          onClick={() =>
            setValue("reaction", "DISLIKE", {
              shouldValidate: true,
              shouldDirty: true,
            })
          }
          aria-label="dislike"
        >
          {reaction === "DISLIKE" ? (
            <LuThumbsDown fill="currentColor" className="cursor-pointer" />
          ) : (
            <LuThumbsDown className="cursor-pointer" />
          )}
        </button>
        {dislikeCount && <span>{dislikeCount}</span>}
      </div>
    </form>
  );
}
