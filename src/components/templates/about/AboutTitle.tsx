import { ImageWrapper } from "@/components/ui/image";
import { LinkToDetails } from "@/components/ui/links";

export default function AboutTitle() {
  return (
    <>
      <div className="flex-1 flex justify-center flex-col py-10">
        <h3 className="text-foreground/80 mb-5 text-2xl md:text-4xl font-black">
          We try to attract the best Professional Team
        </h3>

        <p className="description pb-5 text-base max-w-200">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus
          eleifend, leo nec blandit sagittis, velit velit ultrices dui, eu
          pretium arcu enim vel ligula. Mauris dolor nisl, luctus at auctor ac
        </p>
        <LinkToDetails
          title="Our Team"
          route="/team"
          className="btn-primary w-fit px-6 py-2 shadow-sm *:text-white text-base"
        />
      </div>
      <div className="absolute -top-10 right-20">
        <ImageWrapper src="/images/home/books.webp" className="w-90 h-90" />
      </div>
    </>
  );
}

{
  /* <div className="w-1/3 shrink-0 relative overflow-hidden">
        <div className="absolute size-30 rounded-full bg-primary/20 top-25 left-15" />
        <div className="absolute size-85 rounded-full bg-primary/20 top-25 left-20" />
        <div className="absolute size-45 rounded-full bg-primary/20 right-60 top-10" />
        <ImageWrapper src="/images/home/bg2.png" className="h-120 w-80" />
      </div> */
}
