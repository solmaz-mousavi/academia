import Article from "@/components/templates/home/article";
import Category from "@/components/templates/home/category";
import Course from "@/components/templates/home/course";
import Intro from "@/components/templates/home/intro/intro";
import Status from "@/components/templates/home/status/status";
import Teacher from "@/components/templates/home/teacher";
import Welcome from "@/components/templates/home/welcome";

export default function Home() {
  return (
    <>
      <Welcome />
      <Intro />
      <Status />
      <Category />
      <Course />
      <Teacher />
      <Article />
    </>
  );
}
