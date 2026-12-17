import Article from "@/components/templates/home/Article";
import Category from "@/components/templates/home/Category";
import Course from "@/components/templates/home/Course";
import Intro from "@/components/templates/home/intro/Intro";
import Status from "@/components/templates/home/status/Status";
import Teacher from "@/components/templates/home/Teacher";
import Welcome from "@/components/templates/home/Welcome";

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
