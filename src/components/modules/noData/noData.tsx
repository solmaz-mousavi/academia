import { LuInbox } from "react-icons/lu";

type NoDataProps = {
  title?: string;
  description?: string;
  className?:string;
};

export default function NoData({
  title = "No Data Found",
  description = "There is nothing to display here at the moment.",
  className,
}: NoDataProps) {
  return (
    <div className={`flex min-h-60 flex-col items-center justify-center px-5 py-10 text-center ${className}`}>
      <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-foreground/5 text-foreground/40">
        <LuInbox size={32} strokeWidth={1.5} />
      </div>

      <h3 className="mb-2 text-lg font-semibold">
        {title}
      </h3>

      <p className="max-w-sm text-sm leading-6 text-foreground/50">
        {description}
      </p>
    </div>
  );
}
