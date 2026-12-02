import Link from "next/link";
import { FaPhoneAlt } from "react-icons/fa";
import { FaLocationPin, FaPaperPlane } from "react-icons/fa6";
import SmTitle from "../../../modules/titles/smTitle";

export default function Contact() {
  return (
    <div className="w-full sm:w-1/2 xl:-w-75 p-5">
			<SmTitle title="Have a Question?" />
			
      <div className="flex items-start gap-2 mb-5">
        <FaLocationPin className="text-turquoise text-lg" />
        <p className="desc">
          203 Fake St. Mountain View, San Francisco, California, USA
        </p>
      </div>
      <div className="flex items-start gap-2 mb-5">
        <FaPhoneAlt className="text-turquoise text-lg" />
        <Link
          className="desc"
          href="tel:+23923929210"
        >
          +2 392 3929 210
        </Link>
      </div>
      <div className="flex items-start gap-2 mb-5">
        <FaPaperPlane className="text-turquoise text-lg" />
        <Link
          className="desc"
          href="mailto:info@yourdomain.com"
        >
          info@yourdomain.com
        </Link>
      </div>
    </div>
  );
}
