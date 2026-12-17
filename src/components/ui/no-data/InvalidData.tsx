import { PageTitle } from "@/components/modules/titles";
import { ErrorView } from "../../ui/error";

export default function InvalidData({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div className={className}>
      <PageTitle title="NO DATA" />
      <ErrorView
        code="404"
        title="Content Not Available"
        description="The information you're looking for is invalid, unavailable, or no longer exists."
      />
    </div>
  );
}
