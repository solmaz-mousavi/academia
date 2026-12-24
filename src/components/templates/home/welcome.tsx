import LinkToDetails from "@/components/ui/links/LinkToDetails";

export default function Welcome() {
  return (
    <section className="student-background bg-fixed h-screen">
      <div className="bg-black/40 md:bg-black/20 xl:bg-transparent h-full flex flex-col justify-center items-center">
        <div
          className="w-4/5 max-w-300"
          data-aos="fade-up"
          data-aos-easing="ease"
          data-aos-duration="700"
        >
          <h1 className="text-foreground/80 mb-2.5 uppercase text-lg font-bold tracking-wide">
            welcome to academia
          </h1>
          <h3 className="text-foreground text-4xl/tight text-wrap">
            Best Online Education Expertise
          </h3>
          <p className="text-foreground/80 mb-6 text-lg/tight text-wrap max-w-200">
            Far far away, behind the word mountains, far from the countries
            Vokalia and Consonantia, there live the blind texts.
          </p>
        </div>

        <div
          className="w-4/5 max-w-300 flex flex-wrap gap-2"
          data-aos="fade-up"
        >
          <LinkToDetails
            title="get started now"
            route="/courses"
            className="btn-primary justify-center w-50 h-12 *:text-base *:text-background hover:*:text-pure-background"
          />
          <LinkToDetails
            title="view courses"
            route="/courses"
            className="btn-background justify-center w-50 h-12 *:text-base *:text-primary/60 hover:*:text-primary"
          />
        </div>
      </div>
    </section>
  );
}
