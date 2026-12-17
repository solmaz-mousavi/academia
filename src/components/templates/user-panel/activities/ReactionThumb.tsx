import { ImageWrapper } from "@/components/modules/image";
import { Info } from "@/components/modules/info";
import { SmTitle } from "@/components/modules/titles";
import { DocumentName, ReactionType } from "@/types";
import Link from "next/link";
import { LuThumbsDown, LuThumbsUp } from "react-icons/lu";
import { AddReactionForm } from "../../forms";

export default function ReactionThumb({
  title,
  image,
  documentID,
  documentName,
  reaction,
  updatedAt,
}: {
  title?: string;
  image?: string;
  documentID: string;
  documentName: DocumentName | "COMMENT";
  reaction: ReactionType;
  updatedAt: Date;
}) {
  return (
    <div className="relative w-full flex items-center justify-between py-4 border-b border-gray/30">
      <div className="flex items-center gap-3">
        <ImageWrapper
          image={image}
          className="w-30 h-10 rounded-md shadow-sm shrink-0"
          darkFilter={false}
        />

        <div className="flex-1">
          <div className="flex items-center gap-2">
            {title && (
              <Link href={`/courses/${documentID}`}>
                <SmTitle title={title} />
              </Link>
            )}
            <div className="px-4 py-1 bg-primary/10 rounded-full text-xs text-primary font-semibold">
              {documentName}
            </div>
          </div>
          <Info
            infoType="date"
            value={updatedAt.toDateString()}
            className="*:text-xs"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="w-px h-12 bg-gray/30 my-auto mx-3" />
        <AddReactionForm
          initialLike={reaction}
          documentID={documentID}
          documentName={documentName}
        />
      </div>
    </div>
  );
}
