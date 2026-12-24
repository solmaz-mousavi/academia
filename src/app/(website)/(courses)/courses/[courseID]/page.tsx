import { redirect } from "next/navigation";

export default async function CourseDetailsPage({
  params,
}: {
  params: Promise<{ courseID: string }>;
}) {
  const { courseID } = await params;

  redirect(`/courses/${courseID}/comments`);
}