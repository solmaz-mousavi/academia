import { CounterUp } from "@/components/modules/counterUp";
import { LinkToDetails } from "@/components/modules/links";
import {  FaBookOpen, FaCommentDots, FaStar } from "react-icons/fa";
import { IconType } from "react-icons/lib";
import { BiSolidLike } from "react-icons/bi";

type StatusType = "comment" | "reaction" | "rate" | "course";
export default function Status2({
  statusType,
  value,
  title,
  route = "/userpanel",
  color,
}: {
  statusType: StatusType;
  value: number;
  title?: string;
  route?: string;
  color?: string;
}) {
  const iconMap: Record<StatusType, IconType> = {
    comment: FaCommentDots,
    reaction: BiSolidLike,
    course: FaBookOpen,
    rate: FaStar,
  };
  const Icon = iconMap[statusType];
  return (
    <div
      className="card-solid relative flex items-center gap-2 p-5 overflow-hidden"
      style={
        {
          "--primary": color,
        } as React.CSSProperties
      }
    >
      <Icon className={`size-8 text-primary`} fill={color} />
      <div>
        <CounterUp number={value} className="text-xl font-bold ps-2" />
        <p className="text-foreground/50 ps-2 leading-0 pt-1 font-semibold">
          {title}
        </p>
      </div>

      <LinkToDetails
        title=""
        route={route}
        className="text-primary font-bold absolute right-2 bottom-2 z-5"
      />
      <Icon className="absolute size-25 right-0 -bottom-12 text-primary/10 -rotate-45"/>
      <Icon className="absolute size-25 -right-10 -bottom-15 text-primary/10 -rotate-90"/>
    </div>
  );
}


