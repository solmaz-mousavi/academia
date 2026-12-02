import StatusThumb from "./statusThumb";
import UserModel from "@/models/user";
import CourseModel from "@/models/course";
import ArticleModel from "@/models/article";
import { statusData } from "@/data/status";

export default async function Status() {
  const users = await UserModel.find({ role: "TEACHER" }, "");
  const courses = await CourseModel.find({}, "");
  const students = await UserModel.find({ role: "STUDENT" }, "");
  const articles = await ArticleModel.find({}, "");

  const status = statusData({
    users: users.length,
    courses: courses.length,
    students: students.length,
    articles: articles.length,
  });

  return (
    <section className="bg-[url(/images/home/status.jpg)] bg-center bg-cover ">
      <div className="bg-black/50">
        <div className="container-lg flex justify-center items-center flex-wrap py-20">
          {status.map((item) => (
            <StatusThumb
              title={item.title}
              number={item.number}
              image={item.image}
              key={item.id}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
