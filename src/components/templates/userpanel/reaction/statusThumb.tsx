import { CounterUp } from "@/components/modules/counterUp";
import { FaComment } from "react-icons/fa";
import { IconType } from "react-icons/lib";
import { LuBookOpen, LuStar, LuThumbsDown, LuThumbsUp } from "react-icons/lu";

type StatusType = "comment" | "like" | "dislike" | "course" | "score";
export default function StatusThumb({
  statusType,
  value,
  title,
  className,
}: {
  statusType: StatusType;
  value: number;
  title: string;
  className?: string;
}) {
  const iconMap: Record<StatusType, IconType> = {
    comment: FaComment,
    like: LuThumbsUp,
    dislike: LuThumbsDown,
    course: LuBookOpen,
    score: LuStar,
  };
  const Icon = iconMap[statusType];
  return (
    <div
      className={`card blur-background shadow-lg after:rounded-lg flex justify-start items-center flex-col py-2 w-30 ${className}`}
    >
      <Icon className="size-6 text-white" />
      <h4 className="uppercase font-normal text-sm/snug text-white/70 text-wrap pt-2">
        {title}
      </h4>
      <CounterUp
        number={value}
        className="text-white text-3xl font-bold mt-4"
      />
    </div>
  );
}
