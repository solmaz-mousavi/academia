"use client";
import ErrorView from "@/components/ui/error/ErrorView";
import PageTitle from "@/components/modules/titles/pageTitle";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <>
      <PageTitle title="AN ERROR OCCURED" />
      <ErrorView onRetry={reset} />
    </>
  );
}
