import PageTitle from "@/components/modules/titles/pageTitle";
import ErrorView from "../error/ErrorView";

export default function InvalidData() {
  return (
    <div>
      <PageTitle title="NO DATA" />
      <ErrorView
        code="404"
        title="Content Not Available"
        description="The information you're looking for is invalid, unavailable, or no longer exists."
      />
    </div>
  );
}
