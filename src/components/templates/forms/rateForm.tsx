"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import axios from "axios";
import { addRateSchema } from "@/schemas";
import { FaRegStar, FaStar } from "react-icons/fa";
import { RateFormProps } from "../../../types/form/formProps.type";

type RateFormData = z.infer<typeof addRateSchema>;

export default function RateForm({
  initialScore = 0,
  documentName,
  documentID,
  className,
}: RateFormProps) {
  const router = useRouter();

  const {
    control,
    handleSubmit,

    setValue,
    formState: { isSubmitting },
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
            {item <= score ? <FaStar className={`text-primary text-xl cursor-pointer ${className}`} /> : <FaRegStar className={`text-primary text-xl cursor-pointer ${className}`} />}
          </button>
        ))}

      </form>
        <p className={`text-primary text-xl ${className}`}> ( {score} )</p>
    </div>
  );
}
