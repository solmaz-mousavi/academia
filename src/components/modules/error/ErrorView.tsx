import Link from "next/link";
import { LuCircleAlert, LuHouse, LuRefreshCw } from "react-icons/lu";

type ErrorViewProps = {
  code?: string;
  title?: string;
  description?: string;
  onRetry?: () => void;
  homeLink?: string;
};

export default function ErrorView({
  code = "500",
  title = "Oops! Something went wrong.",
  description = "We couldn't process your request. Please try again later.",
  onRetry,
  homeLink = "/",
}: ErrorViewProps) {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-5">
      <div className="w-full max-w-md text-center space-y-6">

        <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-primary/10 text-primary">
          <LuCircleAlert size={38} strokeWidth={1.5} />
        </div>

        <div className="space-y-3">
          <span className="text-sm font-medium text-primary">
            ERROR {code}
          </span>

          <h1 className="text-3xl font-bold">
            {title}
          </h1>

          <p className="text-sm leading-7 text-foreground/60">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {onRetry && (
            <button
              onClick={onRetry}
              className="flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-white transition hover:opacity-90"
            >
              <LuRefreshCw size={16} />
              Try Again
            </button>
          )}

          <Link
            href={homeLink}
            className="flex items-center gap-2 rounded-lg border border-foreground/15 px-5 py-3 text-sm font-medium transition hover:bg-foreground/5"
          >
            <LuHouse size={16} />
            Go Home
          </Link>
        </div>

      </div>
    </div>
  );
}
