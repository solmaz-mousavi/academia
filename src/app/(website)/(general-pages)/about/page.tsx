import { PageTitle } from "@/components/modules/titles";
import SectionTitle from "@/components/modules/titles/SectionTitle";
import AboutTitle from "@/components/templates/about/AboutTitle";
import AboutIntro from "@/components/templates/home/intro/AboutIntroThumb";

function About() {
  return (
    <div className="w-full">
      <PageTitle title="About Us">
        <AboutTitle />
      </PageTitle>
      <div className="container">
        <SectionTitle
          topTitle="Our mission"
          mainTitle="To make quality education accessible to everyone, everywhere."
        />
        <AboutIntro />
        <div className="w-full grid grid-cols-4 gap-3"></div>
        <SectionTitle
          topTitle="learn anything"
          mainTitle="Benefits About Online Learning Expertise"
        />
        <p className="description text-justify pb-10">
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
        <p className="description text-justify pb-10">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus
          eleifend, leo nec blandit sagittis, velit velit ultrices dui, eu
          pretium arcu enim vel ligula. Mauris dolor nisl, luctus at auctor ac,
          porttitor id ipsum. Sed ut eros vel sem tempor suscipit. Proin vitae
          ipsum ex. Nam fringilla amet.
        </p>
        <p className="description text-justify pb-10">
          Lorem ipsum dolor sit amet, ipsum ex. Nam fringilla magna non massa
          ullamcorper viverra. Nullam eget sapien sem. Phasellus faucibus metus
          vitae lobortis cursus. In dapibus lacinia nulla eu eleifend. Aenean
          pellentesque, neque vitae lobortis interdum, mauris orci efficitur
          risus, vestibulum sodales lectus est eget odio. Etiam nulla diam,
          consectetur eu varius sit amet, fringilla ac ligula. Curabitur
          faucibus nulla non diam egestas, vel molestie metus feugiat. Aliquam
          facilisis purus non quam bibendum congue id ut ipsum. Cras auctor urna
          justo, ac tempor nisl semper sit amet.
        </p>
      </div>
    </div>
  );
}

export default About;
