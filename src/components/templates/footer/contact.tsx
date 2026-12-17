import { SmTitle } from "@/components/modules/titles";
import Link from "next/link";
import { FaPhoneAlt } from "react-icons/fa";
import { FaLocationPin, FaPaperPlane } from "react-icons/fa6";

export default function Contact() {
  return (
    <div className="w-full sm:w-1/2 xl:w-1/4 p-3">
			<SmTitle title="Have a Question?" />
			
      <div className="flex items-center gap-2 mb-5">
        <FaLocationPin className="text-primary text-lg" />
        <p className="description">
          203 Fake St. Mountain View, San Francisco, California, USA
        </p>
      </div>
      <div className="flex items-start gap-2 mb-5">
        <FaPhoneAlt className="text-primary text-lg" />
        <Link
          className="description"
          href="tel:+23923929210"
        >
          +2 392 3929 210
        </Link>
      </div>
      <div className="flex items-start gap-2 mb-5">
        <FaPaperPlane className="text-primary text-lg" />
        <Link
          className="description"
          href="mailto:info@yourdomain.com"
        >
          info@yourdomain.com
        </Link>
      </div>
    </div>
  );
}
