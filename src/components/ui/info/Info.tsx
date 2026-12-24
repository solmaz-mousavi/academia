import { InfoType } from "@/types/shared/shared.type";
import { defaultIcons } from "./defaultIcons";

export default function Info({
  infoType,
  value,
  title="",
  className = "",
}: {
  infoType: InfoType;
  value: string | number;
  title?:string
  className?: string;
}) {
  const Icon = defaultIcons[infoType];
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <span className="label">
        <Icon />
      </span>
      <p className="label"> {value} {title}</p>
    </div>
  );
}
