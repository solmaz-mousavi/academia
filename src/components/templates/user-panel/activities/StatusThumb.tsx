import { CounterUp } from "@/components/modules/counterUp";
import { LinkToDetails } from "@/components/modules/links";
import { FaComment } from "react-icons/fa";
import { IconType } from "react-icons/lib";
import { LuBookOpen, LuStar, LuThumbsDown, LuThumbsUp } from "react-icons/lu";

type StatusType = "comment" | "like" | "dislike" | "course" | "score";
export default function StatusThumb({
  statusType,
  value,
  title,
  route = "/userpanel",
  className,
}: {
  statusType: StatusType;
  value: number;
  title?: string;
  route?: string;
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
    <div className="card-solid flex flex-col justify-center px-5 py-10">
      <Icon
        className={`size-14 p-4 rounded-full text-white font-light mb-3 ${className}`}
      />
      <div className="flex items-center justify-between">
        <div>
          <CounterUp number={value} className="text-xl font-bold ps-2" />
          <p className="text-foreground/50 ps-2 leading-0 pt-1 font-semibold">
            {title}
          </p>
        </div>
        <LinkToDetails
          title=""
          route={route}
          className="text-primary font-bold"
        />
      </div>
    </div>
  );
}
