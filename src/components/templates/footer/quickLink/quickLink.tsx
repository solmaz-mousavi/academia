import { navbarData } from "@/data/navbar";
import { MdArrowRightAlt } from "react-icons/md";
import Link from "next/link";
import SmTitle from "../../../modules/titles/smTitle";

export default function QuickLink() {
  return (
    <div className="w-full sm:w-1/2 p-5 xl:w-50">
      <SmTitle title="Quick Links" />

      {navbarData &&
        navbarData.map((item) =>
          item.route && (
            <div key={item._id} className="flex items-center gap-1 mb-2">
              <MdArrowRightAlt className="text-turquoise text-lg" />
              <Link
                href={item.route}
                className="text-base font-medium text-gray hover:text-turquoise"
              >
                {item.title}
              </Link>
            </div>
          )
        )}
    </div>
  );
}
