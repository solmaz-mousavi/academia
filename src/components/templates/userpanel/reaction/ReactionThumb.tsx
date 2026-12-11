import { SmTitle } from "@/components/modules/titles";
import { DocumentName, ReactionType } from "@/types";
import Link from "next/link";
import {
  LuBookOpen,
  LuFileText,
  LuMessageSquare,
  LuThumbsDown,
  LuThumbsUp,
} from "react-icons/lu";

export default function ReactionThumb({
  title,
  documentID,
  documentName,
  reaction,
  updatedAt,
}: {
  title?: string;
  documentID: string;
  documentName: DocumentName | "COMMENT";
  reaction: ReactionType;
  updatedAt: Date;
}) {
  const iconMap = {
    COURSE: LuBookOpen,
    ARTICLE: LuFileText,
    COMMENT: LuMessageSquare,
  };
  const Icon = iconMap[documentName];
  return (
    <div className="w-full flex items-center justify-between py-2 px-4 not-last:border-b not-last:border-gray/40">
      <div className="flex items-center gap-2">
        <div className="bg-pureBackground p-2 rounded-full shadow-md">
          <Icon className="size-5 text-primary/70" />
        </div>
        {title && (
          <Link href={`/courses/${documentID}`}>
            {" "}
            <SmTitle title={title} />{" "}
          </Link>
        )}
        <div className="flex items-center gap-1 px-4 py-1 bg-primary/10 rounded-lg text-sm text-foreground/50">
          <span>{documentName}</span>
        </div>
        <p className="description"> {updatedAt.toDateString()} </p>
      </div>

      <div>
        {reaction === "DISLIKE" ? (
          <LuThumbsDown className="text-red-600" />
        ) : (
          <LuThumbsUp className="text-green-600" />
        )}
      </div>
    </div>
  );
}
