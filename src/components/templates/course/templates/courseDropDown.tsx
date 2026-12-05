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
    console.log(lessonID)
    sp.set("lessonID", lessonID);
    router.replace(`${pathname}?${sp?.toString()}`, { scroll: false });
  }

  return (
    <div>
      <div
        className={`flex justify-between gap-3 py-1.5 px-3 m-2 border-gray rounded-sm cursor-pointer transition ${
          showMenu ? "text-background bg-primary" : "text-foreground bg-background"
        }`}
        onClick={() => setShowMenu((prev) => !prev)}
      >
        <div>
           {item.title}
        </div>
        <div className="flex items-center gap-2 text-sm">
          {links.length} lessons <FaArrowDown />{" "}
        </div>
      </div>
      {showMenu ? (
        <div
          className={`${
            showMenu ? "opacity-100 visible" : "opacity-0 invisible"
          } ${className}`}
          data-aos="fade-in"
        >
          {orderedLessons.map(
            (item) =>
              item && (
                <div
                  key={item._id?.toString()}
                  className={`mx-4 not-last:border-b border-b-gray/40 p-2 text-sm flex items-center justify-between cursor-pointer ${
                    (activeLessonID===item._id?.toString()) ? "text-primary font-bold" : "text-foreground"
                  }`}
                  onClick={() => filterHandler(item._id?.toString())}
                >
                  <div className="flex items-center gap-2">
                    <div className="size-6 bg-foreground/40 flex-center rounded-full text-background">{item.order}</div> {item.title}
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
