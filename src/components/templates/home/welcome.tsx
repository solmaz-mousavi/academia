import LinkToDetails from "@/components/modules/links/linkToDetails";

export default function Welcome() {
  return (
    <section className=" bg-[url(/images/home/bg_1.jpg)] bg-top-right  bg-cover bg-fixed h-screen">
			<div className="bg-black/60 md:bg-black/30 xl:bg-transparent h-full flex flex-col justify-center items-center">

		
      <div
        className="w-4/5 max-w-300"
        data-aos="fade-up"
        data-aos-easing="ease"
        data-aos-duration="800"
      >
        <h1 className="text-white/80 mb-2.5 uppercase text-lg font-bold tracking-wide">
          welcome to academia
        </h1>
        <h3 className="text-white text-4xl/tight text-wrap">
          Best Online Education Expertise
        </h3>
        <p className="text-white/80 mb-6 text-lg/tight text-wrap">
          Far far away, behind the word mountains, far from the countries
          Vokalia and Consonantia, there live the blind texts.
        </p>
      </div>

      <div className="w-4/5 max-w-300 flex flex-wrap gap-2" data-aos="fade-up">
        <LinkToDetails
          title="get started now"
          route="/courses"
          className="bg-turquoise text-white/70 hover:text-white rounded-sm w-50 h-12"
        />
        <LinkToDetails
          title="view courses"
          route="/courses"
          className="bg-[#e6e6e6] text-turquoise/70 hover:text-turquoise rounded-sm w-50 h-12"
        />
      </div>
				</div>
    </section>
  );
}
