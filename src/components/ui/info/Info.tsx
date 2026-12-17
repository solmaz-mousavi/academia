import { InfoType } from "@/types/shared/shared.type";
import { defaultIcons } from "./defaultIcons";

export default function Info({
  infoType,
  value,
  className = "",
}: {
  infoType: InfoType;
  value: string | number;
  className?: string;
}) {
  const Icon = defaultIcons[infoType];
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <span className="label">
        <Icon />
      </span>
      <p className="label"> {value} </p>
    </div>
  );
}
