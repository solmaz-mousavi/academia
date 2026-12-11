import ErrorView from "@/components/modules/error/ErrorView";
import PageTitle from "@/components/modules/titles/pageTitle";

export default function NotFound() {
  return (
    <>
      <PageTitle title="AN ERROR OCCURED" />
      <ErrorView
        code="404"
        title="Page Not Found"
        description="The page you're looking for doesn't exist or has been moved."
      />
    </>
  );
}
