import { navbarData } from "@/data/navbar";
import { MdArrowRightAlt } from "react-icons/md";
import Link from "next/link";
import { SmTitle } from "@/components/modules/titles";

export default function QuickLink() {
  return (
    <div className="w-full sm:w-1/2 xl:w-1/6 p-3">
      <SmTitle title="Quick Links" />

      {navbarData &&
        navbarData.map((item) =>
  
            <div key={item._id} className="flex items-center gap-1 mb-2">
              <MdArrowRightAlt className="text-primary text-lg" />
              <Link
                href={item.route}
                className="text-base font-medium text-foreground/40 hover:text-primary"
              >
                {item.title}
              </Link>
            </div>
          
        )}
    </div>
  );
}
