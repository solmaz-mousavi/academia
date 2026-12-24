"use client";
import { useState } from "react";
import { FaArrowDown, FaClock } from "react-icons/fa";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CourseDropDownProps } from "@/types/course/courseProps.type";
import { MdAttachFile } from "react-icons/md";
import { CiPlay1 } from "react-icons/ci";
import { LuCheck } from "react-icons/lu";

export default function CourseDropDown({
  item,
  links,
  className,
  completedLessons
}: CourseDropDownProps) {
  const [showMenu, setShowMenu] = useState(false);
  const orderedLessons = links.sort((a, b) => a.order - b.order);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const sp = new URLSearchParams(searchParams?.toString());
  const activeLessonID = searchParams.get("lessonID");

  function filterHandler(lessonID: string) {

    sp.set("lessonID", lessonID);
    router.replace(`${pathname}?${sp?.toString()}`, { scroll: false });
  }

  return (
    <>
      <div
        className={`flex justify-between gap-3 py-2.5 px-3 my-1 rounded-md cursor-pointer transition ${
          showMenu ? "text-pure-background bg-primary" : "text-foreground bg-background"
        }`}
        onClick={() => setShowMenu((prev) => !prev)}
      >
        <div>
           {item.title}
        </div>
        <div className="flex items-center gap-2 text-sm">
          {links.length} lessons <FaArrowDown />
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
                  className={`not-last:border-b border-gray/30 p-2 text-sm flex items-center justify-between cursor-pointer ${
                    (activeLessonID===item._id?.toString()) ? "text-primary font-semibold" : "text-foreground/80"
                  }`}
                  onClick={() => filterHandler(item._id?.toString())}
                >
                  <div className="flex items-center gap-2">
                    <div className={`size-6 flex-center rounded-full font-semibold ${completedLessons?.includes(item._id) ? "bg-primary/10 text-primary" : "bg-foreground/10 text-foreground/80"}`}>{item.order}</div>
                    <div className={`font-semibold ${completedLessons?.includes(item._id) ? "text-primary":"text-foreground/80"}`}>{item.title}</div>
                    {completedLessons?.includes(item._id) && <LuCheck className="text-primary" title="completed"/> }
                    
                                        {item.attachment &&  
                                               <a
                              href={item.attachment}
                              className="block cursor-pointer"
                              download
                              title="download attachment"
                              >
                              <MdAttachFile className="size-7 p-1 bg-primary/10 text-primary rounded-lg"/>
                            </a>}
                  </div>
                

                    <div className={`text-sm flex items-center gap-1 ${completedLessons?.includes(item._id) ? "text-primary":"text-foreground/80"}`}>
<CiPlay1/>
                    {Math.ceil(item.duration / 60)} mins
                    </div>
                 
                </div>
              )
          )}
        </div>
      ) : (
        <></>
      )}
    </>
  );
}
