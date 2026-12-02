import PageTitle from "@/components/modules/titles/pageTitle";
import Intro from "@/components/templates/home/intro/intro";
import Status from "@/components/templates/home/status/status";

function About() {
  return (
    <div>
      <PageTitle title="About Us" />
      <Intro />
      <Status />
    </div>
  );
}

export default About;
