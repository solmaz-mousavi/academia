import Link from "next/link";
import { FaPaperPlane, FaPhoneAlt } from "react-icons/fa";
import { FaLocationPin } from "react-icons/fa6";
import { ContactForm } from "../forms";
import { ImageWrapper } from "@/components/ui/image";

export default function ContactTitle() {
  const address = "203 Fake St. Mountain View, San Francisco, California, USA";
  const phone = "+23923929210";
  const mail = "info@yourdomain.com";
  return (
    <div className="relative flex gap-10">
      <div className="flex justify-start flex-col py-10">
        <h3 className="text-foreground/80 mb-2 text-2xl md:text-4xl font-black">
          Get in touch with us
        </h3>

        <p className="description pb-5 text-base max-w-200">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus
          eleifend, pretium arcu enim vel ligula. Mauris dolor nisl.
        </p>

        <div className="flex items-center gap-2 mb-3">
          <FaLocationPin className="size-12 p-3 bg-primary/10 rounded-full text-primary" />
          <p className="description font-semibold text-base">{address}</p>
        </div>
        <div className="flex items-center gap-2 mb-3">
          <FaPhoneAlt className="size-12 p-3 bg-primary/10 rounded-full text-primary" />
          <Link className="description font-semibold text-base" href={`tel:${phone}`}>
            {phone}
          </Link>
        </div>
        <div className="flex items-center gap-2 mb-3">
          <FaPaperPlane className="size-12 p-3 bg-primary/10 rounded-full text-primary" />
          <Link className="description font-semibold text-base" href={`mailto:${mail}`}>
            {mail}
          </Link>
        </div>
      </div>

      <ContactForm className="w-100!" />
      <div className="absolute bottom-0 right-102">

      <ImageWrapper src="/images/home/mail.webp" className="w-80 h-80 rotate-12"/>
      </div>
    </div>
  );
}
