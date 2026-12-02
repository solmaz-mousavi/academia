"use client";
import { useState } from "react";
import { FaArrowDown } from "react-icons/fa";
import mongoose from "mongoose";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function CourseDropDown({
  item,
  links,
  className,
}: {
  item: { order: number; title: string };
  links: {
    _id: mongoose.Types.ObjectId;
    order: number;
    title: string;
    duration: number;
  }[];
  className?: string;
}) {
  const [showMenu, setShowMenu] = useState(false);
  const orderedLessons = links.sort((a, b) => a.order - b.order);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const sp = new URLSearchParams(searchParams?.toString());
  const activeLessonID = searchParams.get("lessonID");

  function filterHandler(lessonID: string) {
    sp.set("lessonID", lessonID);
    router.replace(`${pathname}?${sp.toString()}`, { scroll: false });
  }

  return (
    <div>
      <div
        className={`flex justify-between gap-3 p-1.5 border-y border-y-white cursor-pointer transition rounded-sm ${
          showMenu ? "text-white bg-turquoise" : "text-white bg-gray-dark"
        }`}
        onClick={() => setShowMenu((prev) => !prev)}
      >
        <div>
          {item.order} {item.title}
        </div>
        <div className="flex items-center gap-2 text-sm">
          {links.length} lessons <FaArrowDown />{" "}
        </div>
      </div>
      {showMenu ? (
        <div
          className={`bg-white ${
            showMenu ? "opacity-100 visible" : "opacity-0 invisible"
          } ${className}`}
          data-aos="fade-in"
        >
          {orderedLessons.map(
            (item) =>
              item && (
                <div
                  key={item._id.toString()}
                  className={`border-b border-b-gray/40 p-2 mx-2 text-sm flex items-center justify-between cursor-pointer ${
                    (activeLessonID===item._id.toString()) ? "text-turquoise font-bold" : "text-gray-dark"
                  }`}
                  onClick={() => filterHandler(item._id.toString())}
                >
                  <div>
                    {item.order} {item.title}
                  </div>
                  <div>{Math.ceil(item.duration / 60)} mins</div>
                </div>
              )
          )}
        </div>
      ) : (
        <></>
      )}
    </div>
  );
}
