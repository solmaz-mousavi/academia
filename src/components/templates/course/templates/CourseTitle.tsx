import { ImageWrapper } from "@/components/ui/image";

export default function CourseTitle() {
  return (
    <>
      <div className="flex justify-center flex-col py-10">
        <h3 className="text-foreground/80 mb-2 text-2xl md:text-4xl font-black">
          Expand Your Skills with our Classes
        </h3>

        <p className="description pb-5 text-base max-w-200">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus
          eleifend, pretium arcu enim vel ligula.
        </p>
      </div>

      <div className="absolute -top-10 right-20 w-80 h-80">
        <ImageWrapper src="/images/home/books.webp" className="w-full h-full" />
      </div>
    </>
  );
}
