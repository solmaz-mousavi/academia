import LinearChart from "@/components/ui/charts/LinearChart";
import { SmTitle } from "@/components/modules/titles";
import { getMonthlyCourseProgress } from "@/services/course/course.service";
import { getUserInfo } from "@/services/user/user.service";
import { redirect } from "next/navigation";
import { LuGraduationCap } from "react-icons/lu";

export default async function MonthlyProgress() {
  const user = await getUserInfo();
  if (!user) {
    redirect("/403");
  }
  const monthlyData = await getMonthlyCourseProgress(user._id.toString());

  return (
    <div className="flex-1 pt-5">
      <SmTitle className="text-foreground/80 mb-2 mt-5">
        <LuGraduationCap
          className="font-semibold text-primary size-5"
          strokeWidth={3}
        />
        Your Learning Journey
      </SmTitle>
      <LinearChart data={monthlyData} tag="lessons" />
    </div>
  );
}
