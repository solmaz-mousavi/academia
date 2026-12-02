import PageTitle from "@/components/modules/titles/pageTitle";

export default function InvalidCourse({ invalidID }: { invalidID?: string }) {
  return (
    <div>
      <PageTitle
        title="Data Not Found"
        breadCrumpReplace={
          invalidID
            ? [{ value: invalidID, replace: "not valid data" }]
            : undefined
        }
      />
    </div>
  );
}
