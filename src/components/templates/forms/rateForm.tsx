"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import axios from "axios";
import { DocumentName } from "@/types";
import { addRateSchema } from "@/schemas/activity/rate.schema";
import { FaRegStar, FaStar } from "react-icons/fa";

type RateFormData = z.infer<typeof addRateSchema>;

export default function RateForm({
  initialScore = 0,
  documentName,
  documentID,
}: {
  initialScore?: number;
  documentName: DocumentName;
  documentID: string;
}) {
  const router = useRouter();

  const {
    control,
    handleSubmit,
    setError,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<RateFormData>({
    resolver: zodResolver(addRateSchema),
    defaultValues: {
      score: initialScore,
    },
  });

  const score = useWatch({
    control,
    name: "score",
  });

  const onSubmit = async (data: RateFormData) => {
    try {
      await axios.post("/api/activity/rate", {
        ...data,
        documentName,
        documentID,
      });
      toast.success("You rate successfully.");
      router.refresh();
    } catch (error) {
      if (!axios.isAxiosError(error)) {
        toast.error("Something went wrong. Please try again.");
        return;
      }

      const result = error.response?.data;

      if (result?.errors?.score?.[0]) {
        setError("score", {
          type: "server",
          message: result.errors.score[0],
        });
        return;
      }

      toast.error(result?.message || "Rating failed. Please try again.");
    }
  };

  const rateArray = [1, 2, 3, 4, 5];
  return (
    <div className="flex items-center gap-2">
      <form onSubmit={handleSubmit(onSubmit)}>
        {rateArray.map((item) => (
          <button
            type="submit"
            disabled={isSubmitting}
            key={item}
            onClick={() =>
              setValue("score", item, {
                shouldValidate: true,
                shouldDirty: true,
              })
            }
            aria-label={`Rate ${item} out of 5`}
          >
            {item <= score ? <FaStar className="text-primary size-6 cursor-pointer" /> : <FaRegStar className="text-primary size-6 cursor-pointer" />}
          </button>
        ))}

        {errors.score?.message && (
          <p className="text-red-500 text-sm">{errors.score.message}</p>
        )}
      </form>
        <p className="text-primary"> ( {score} )</p>
    </div>
  );
}
