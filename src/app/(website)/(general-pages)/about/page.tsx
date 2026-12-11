import PageTitle from "@/components/modules/titles/pageTitle";
import SectionTitle from "@/components/modules/titles/sectionTitle";
import Intro from "@/components/templates/home/intro/intro";
import Status from "@/components/templates/home/status/status";

function About() {
  return (
    <div>
      <PageTitle title="About Us" />
      <div className="container">
        <SectionTitle mainTitle="We try to attract the best Professional Team" />
        <p className="description text-justify mt-4 px-1">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus
          eleifend, leo nec blandit sagittis, velit velit ultrices dui, eu
          pretium arcu enim vel ligula. Mauris dolor nisl, luctus at auctor ac,
          porttitor id ipsum. Sed ut eros vel sem tempor suscipit. Proin vitae
          ipsum ex. Nam fringilla magna non massa ullamcorper viverra. Nullam
          eget sapien sem. Phasellus faucibus metus vitae lobortis cursus. In
          dapibus lacinia nulla eu eleifend. Aenean pellentesque, neque vitae
          lobortis interdum, mauris orci efficitur risus, vestibulum sodales
          lectus est eget odio. Etiam nulla diam, consectetur eu varius sit
          amet, fringilla ac ligula. Curabitur faucibus nulla non diam egestas,
          vel molestie metus feugiat. Aliquam facilisis purus non quam bibendum
          congue id ut ipsum. Cras auctor urna justo, ac tempor nisl semper sit
          amet.
        </p>
      </div>
      <Intro />
      <Status />
      <div className="container py-20">
        <SectionTitle
          topTitle="learn anything"
          mainTitle="Benefits About Online Learning Expertise"
        />
        <p className="description text-justify mt-4 px-1">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus
          eleifend, leo nec blandit sagittis, velit velit ultrices dui, eu
          pretium arcu enim vel ligula. Mauris dolor nisl, luctus at auctor ac,
          porttitor id ipsum. Sed ut eros vel sem tempor suscipit. Proin vitae
          ipsum ex. Nam fringilla magna non massa ullamcorper viverra. Nullam
          eget sapien sem. Phasellus faucibus metus vitae lobortis cursus. In
          dapibus lacinia nulla eu eleifend. Aenean pellentesque, neque vitae
          lobortis interdum, mauris orci efficitur risus, vestibulum sodales
          lectus est eget odio. Etiam nulla diam, consectetur eu varius sit
          amet, fringilla ac ligula. Curabitur faucibus nulla non diam egestas,
          vel molestie metus feugiat. Aliquam facilisis purus non quam bibendum
          congue id ut ipsum. Cras auctor urna justo, ac tempor nisl semper sit
          amet.
        </p>
      </div>
    </div>
  );
}

export default About;
