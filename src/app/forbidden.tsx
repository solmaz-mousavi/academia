import ErrorView from "@/components/modules/error/ErrorView";
import PageTitle from "@/components/modules/titles/pageTitle";

export default function Forbidden() {
  return (
    <>
      <PageTitle title="AN ERROR OCCURED" />
      <ErrorView
        code="403"
        title="Access Denied"
        description="You don't have permission to access this page."
      />
    </>
  );
}
